"""Run with Blender 4.5 in background mode or its bpy Python package.
Local axes are X lateral, -Y anterior, Z up. Rigid segment pivots form the rig.
COLOR_0 carries the patterned coat, with fine filaments sampled on the web."""
from pathlib import Path
from math import sin, cos, pi, exp
import bpy
from mathutils import Vector
import random
import sys

LITE = '--lite' in sys.argv


ROOT = Path(__file__).resolve().parents[1] / 'assets' / 'models'
ROOT.mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
rng = random.Random(38)
coat = bpy.data.materials.new("Velvet")
coat.use_nodes = True
coat.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = .78
eye = bpy.data.materials.new("Obsidian")
eye.diffuse_color = (.002, .004, .009, 1)
eye.roughness = .15

def node(name, position, parent=None, mesh=None):
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.parent = parent
    obj.location = Vector(position) - (parent.matrix_world.translation if parent else Vector())
    bpy.context.view_layer.update()
    return obj

def rgb(color, gain):
    return tuple(min(1, v * gain) for v in color) + (1,)

blue = (.009, .054, .43)
navy = (.008, .014, .048)
cream = (.62, .62, .59)
gold = (.96, .54, .035)
black = (.004, .006, .014)

def surface(name, origin, parent, rings, sides, sample, material=coat):
    if LITE:
        rings, sides = max(8, rings//2), max(12, sides//2)
    vertices, colors, faces = [], [], []
    for i in range(rings+1):
        for j in range(sides):
            v, c = sample(i/rings, j*2*pi/sides)
            vertices.append(v)
            colors.append(c)
            if i < rings:
                a = i*sides + j
                b = i*sides + (j+1)%sides
                faces.append((a,b,b+sides,a+sides))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    if material == coat:
        attr = mesh.color_attributes.new(name='Coat', type='BYTE_COLOR', domain='POINT')
        for item, color in zip(attr.data, colors):
            item.color = color
    for face in mesh.polygons:
        face.use_smooth = True
    mesh.materials.append(material)
    return node(name, origin, parent, mesh)

def body(name, pos, size, kind, parent):
    def sample(t, a):
        lat = pi*(t-.5)
        x, y, z = cos(lat)*cos(a), cos(lat)*sin(a), sin(lat)
        c = navy
        gain = rng.uniform(.68, 1.22)
        if kind == 'abdomen':
            x *= 1 + .16*y
            z += .15*y
            width = .19 + .10*cos(y*17) + .17*exp(-((y+.15)*4)**2)
            if abs(x)<width+.03*sin(51*y) and z>.43:
                c = cream
                gain *= .72
            elif abs(x)<.84 and z>.38:
                gain *= 1.4+.65*sin(19*y+abs(x)*5)
        elif kind == 'shield':
            r = (x*x+y*y)**.5
            z -= .15*exp(-r*r*36) + .03*cos(12*a)*r
            gain *= (.78+.28*cos(12*a)+.22*sin(24*a))
            if z>.24 and (abs(x)<.09+.30*abs(y)**2 or (abs(x)>.72 and y<.4)):
                c = cream
            elif z>.38 and cos(12*a)>.7:
                c = (.021,.045,.121)
        elif kind == 'jaw':
            c = (.006,.021,.078)
        else:
            c = black
        return (x*size[0],y*size[1],z*size[2]),rgb(c,gain)
    small = kind in ('eye','jaw','mount')
    return surface(name,pos,parent,14 if small else 40,22 if small else 80,sample, eye if kind=='eye' else coat)

root = node('Sapphire', (0,0,0))
body('Abdomen',(0,1.16,1.04),(.78,1.07,.73),'abdomen',root)
body('Carapace',(0,-.43,.89),(.83,.93,.54),'shield',root)
body('OcularMount',(0,-1.14,1.165),(.229,.135,.118),'mount',root)

# Coxa/trochanter base, femur, patella, tibia, metatarsus, tarsus.
paths = [
[(.39,-.87,.72),(.68,-1.05,.70),(1.19,-1.89,1.57),(1.29,-2.31,1.41),(1.19,-3.05,.66),(.97,-3.82,.16),(.79,-4.24,.087)],
[(.58,-.60,.72),(.84,-.73,.72),(1.79,-1.22,1.68),(2.19,-1.53,1.61),(2.78,-2.01,.80),(3.21,-2.56,.15),(3.51,-2.96,.08)],
[(.6,-.21,.72),(.84,-.14,.74),(1.79,.39,1.51),(2.21,.62,1.47),(2.97,.76,.72),(3.50,1.12,.16),(3.86,1.36,.09)],
[(.46,.05,.72),(.68,.29,.71),(1.13,1.53,1.54),(1.34,2.03,1.37),(1.78,2.86,.72),(2.22,3.60,.16),(2.52,3.99,.08)],
[(.17,-.94,.61),(.33,-1.24,.55),(.55,-1.57,.91),(.54,-1.84,.83),(.51,-2.05,.37),(.40,-2.29,.116)]]
radii = [.217,.224,.196,.163,.121,.087]

def link(label, start, end, k, scale, parent):
    axis = end-start
    tangent = axis.normalized()
    right = Vector((0,0,1)).cross(tangent).normalized()
    up = tangent.cross(right)
    radius = radii[k]*scale
    def sample(t,a):
        # Rounded ends with a slight taper and asymmetric muscle bulge.
        cap = min(1, t*7, (1-t)*7)
        w = radius*(1.03-.22*t+.19*sin(t*pi))*(cap*(2-cap))**.5
        p = axis*t + tangent*(t-.5)*radius*1.35
        p += w*(cos(a)*right+sin(a)*up)
        p += up*(radius*.27*sin(t*pi))
        # A broken stripe down the leading edge of each joint.
        variation = .028*sin(11*a+14*t)+.036*cos(7*a-6*t)
        patch = t + variation
        value = rng.uniform(.43,1.36)*(.57+.41*sin(a))*(.88+.12*sin(8*a))
        c = blue if k in (1,2,3,4) else navy
        if k == 1:
            value *= .28+.72*t
        if k == 0 or t<.055 or t>.94:
            c = black
        elif k in (2,3) and ((.06<patch<.125 and sin(a)>.25) or
                             (abs(abs(cos(a))-.28+variation)<.12 and sin(a)>0 and patch<(.74 if k==2 else .42))):
            c = cream
        elif k == 4 and patch<.33 and sin(a)>.12 and abs(cos(a)+variation)<.61:
            c = gold if patch<.28 else navy
        elif k==3 and .72<patch<.90 and sin(a)>.55:
            c = gold
        elif k==5:
            c = black
        if k > 0 and c == blue:
            value *= .28+.72*(sin(pi*t)**.7)
        return tuple(p),rgb(c,value)
    return surface(label,start,parent,24,24,sample)

for sign,side in [(-1,'L'),(1,'R')]:
    body('Chelicera'+side,(.198*sign,-1.36,.715),(.219,.347,.386),'jaw',root)
    for i,(x,y,z,r) in enumerate([(.071,-1.266,1.20,.058),(.083,-1.218,1.26,.043),(.176,-1.237,1.165,.036),(.208,-1.195,1.213,.029)]):
        body(f'Eye{side}{i}',(sign*x,y,z),(r,r,r),'eye',root)
    for i,path in enumerate(paths):
        points = [Vector((sign*x,y,z)) for x,y,z in path]
        if sign<0:
            for k,p in enumerate(points):
                p.y += (k/6)*[.26,.38,-.37,-.18,.11][i]
                p.x += (k/6)*[-.32,.05,.15,.11,.08][i]
        chain = node(f'Limb{side}{i}',points[0],root)
        for k,(a,b) in enumerate(zip(points,points[1:])):
            chain = link(f'Seg{side}{i}_{k}',a,b,k,.74 if i==4 else 1,chain)
        node(f'Tip{side}{i}',points[-1],chain)

bpy.ops.export_scene.gltf(filepath=str(ROOT / ('sapphire-lite.glb' if LITE else 'sapphire.glb')),export_format='GLB',
                          export_vertex_color='ACTIVE',export_yup=True,
                          export_animations=False,export_extras=False)


# File URLs cannot fetch sibling binary resources in most browsers. Package
# the small model separately for direct, offline previews of index.html.
if LITE:
    import base64
    import gzip
    data = gzip.compress((ROOT / "sapphire-lite.glb").read_bytes(), mtime=0)
    encoded = base64.b64encode(data).decode("ascii")
    (ROOT / "preview.js").write_text('window.sapphirePreview="' + encoded + '";\n', encoding="ascii")
