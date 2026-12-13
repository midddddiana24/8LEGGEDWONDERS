// All critical content is HTML. Only promote the still to a pinned scene after
// the model, shaders, habitat and scroll controller are ready.
(() => {
  const hero = document.querySelector('#hero');
  const frame = hero.querySelector('.habitat');
  const stage = hero.querySelector('.stage');
  const button = document.querySelector('#motion');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = matchMedia('(max-aspect-ratio:6/5),(max-width:860px)');
  const short = matchMedia('(max-height:619px),(max-height:679px) and (orientation:landscape)');
  const clamp = n => Math.max(0,Math.min(1,n));
  const smooth = n => clamp(n)**2*(3-2*clamp(n));
  const canvas = document.createElement('canvas');
  let renderer, timeline, raf, observer, sizeObserver, failed = false;
  function fallback() {
    if (failed) return;
    failed = true;
    const progress = timeline?.progress || 0;
    const oldHeight = hero.offsetHeight;
    cancelAnimationFrame(raf);
    observer?.disconnect();
    sizeObserver?.disconnect();
    timeline?.kill();
    renderer?.dispose();
    canvas.remove();
    hero.classList.remove('live');
    button.hidden = true;
    for (const element of hero.querySelectorAll('.intro,.field-note,.subject,.habitat')) {
      element.removeAttribute('style');
    }
    // Avoid jumping past the shop if a context is lost mid-scroll.
    if (progress) scrollBy({top:(hero.offsetHeight-oldHeight)*progress,behavior:'instant'});
  }
  if (!window.gsap || !window.ScrollTrigger || motion.matches || navigator.connection?.saveData ||
      !window.WebGL2RenderingContext || !window.IntersectionObserver || !window.ResizeObserver) return;
  const library = document.createElement('script');
  library.src = 'js/vendor/three.min.js';
  library.onerror = fallback;
  library.onload = () => start(window.Habitat3D).catch(error => {
    console.warn('Static habitat selected',error.message);
    fallback();
  });
  document.head.append(library);

  // Fine variations in the coat and a warm grazing light against the blue fill.
  function velvet(T, strand) {
    return new T.ShaderMaterial({
      vertexColors:true,transparent:strand,depthWrite:!strand,
      defines:strand ? {STRAND:1} : {},
      vertexShader:'varying vec3 tint, n, pos; varying float endFade;\n'+
        '#ifdef STRAND\nattribute float fade;\n#endif\n'+
        'void main(){ vec4 v=modelViewMatrix*vec4(position,1.); pos=v.xyz; n=normalMatrix*normal; tint=color.rgb; endFade=1.;\n'+
        '#ifdef STRAND\nendFade=fade;\n#endif\n gl_Position=projectionMatrix*v; }',
      fragmentShader:[
        'varying vec3 tint,n,pos;varying float endFade;',
        'void main(){',
        'vec3 N=normalize(n),V=normalize(-pos);',
        'float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);',
        'float key=max(0.,dot(N,normalize(vec3(-.42,.83,.4))));',
        'float sun=max(0.,dot(N,normalize(vec3(.58,.72,-.54))));',
        'vec3 light=vec3(.068,.085,.15)+vec3(.52,.59,.78)*key*key+vec3(.84,.46,.24)*sun;',
        'vec3 outColor=tint*light;',
        '#ifdef STRAND',
        'outColor+=vec3(1.,.44,.11)*sun*sun*(.28+rim*2.1)+vec3(.058,.13,.26)*rim*key;',
        'outColor*=.75;',
        '#else',
        'outColor+=rim*(vec3(.42,.21,.083)*sun+vec3(.04,.08,.16)*key);',
        '#endif',
        'gl_FragColor=vec4(outColor,endFade);',
        '#include <colorspace_fragment>',
        '}'
      ].join('\n')
    });
  }

  // Sample the actual coat so that the markings and hairs articulate together.
  function groom(T, mesh, material, density) {
    const attr = mesh.geometry.attributes, index = mesh.geometry.index;
    const vertices=[], normals=[], colors=[], fade=[];
    const p = new T.Vector3(), n = new T.Vector3(), tint = new T.Vector3();
    const scratch = new T.Vector3(), direction = new T.Vector3();
    const isLeg = mesh.name.startsWith('Seg');
    const next = mesh.children[0];
    const length = isLeg ? next.position.length() : 2;
    const axis = isLeg ? next.position.clone().normalize() : new T.Vector3(0,.1,-1).normalize();
    const hairs = Math.round(density * (isLeg ? length*1650 : mesh.name.startsWith('Chelicera') ? 1200 : 14500));
    for (let i=0;i<hairs;i++) {
      const tri = Math.floor(Math.random()*index.count/3)*3;
      const u=Math.sqrt(Math.random()),v=Math.random();
      p.setScalar(0);n.setScalar(0);tint.setScalar(0);
      for (let j=0;j<3;j++) {
        const id = index.getX(tri+j);
        const w = j===0 ? 1-u : j===1 ? u*(1-v) : u*v;
        p.addScaledVector(scratch.fromBufferAttribute(attr.position,id),w);
        n.addScaledVector(scratch.fromBufferAttribute(attr.normal,id),w);
        tint.addScaledVector(scratch.fromBufferAttribute(attr.color,id),w);
      }
      n.normalize();
      const guard = Math.random()<.074;
      const len = (.036 + Math.random()*.065) * (guard ? 1.87 : 1);
      direction.copy(axis).addScaledVector(n, (guard ? .89 : .36) - axis.dot(n));
      direction.addScaledVector(scratch.randomDirection(),.28).normalize();
      tint.multiplyScalar(.38+Math.random()**3*2.4);
      if (guard) tint.addScalar(.018);
      p.addScaledVector(n,-.003);
      vertices.push(p.x,p.y,p.z);
      p.addScaledVector(direction,len);
      vertices.push(p.x,p.y,p.z);
      normals.push(n.x,n.y,n.z,n.x,n.y,n.z);
      colors.push(tint.x,tint.y,tint.z,tint.x,tint.y,tint.z);
      fade.push(.95,guard ? .47 : .16);
    }
    const geometry = new T.BufferGeometry();
    for(const [name,data] of Object.entries({position:vertices,normal:normals,color:colors,fade})) {
      geometry.setAttribute(name,new T.Float32BufferAttribute(data,name==='fade'?1:3));
    }
    mesh.add(new T.LineSegments(geometry,material));
  }

  // Project each resting segment onto the ground. The penumbra widens with
  // distance from the bark. All limb animation keeps both endpoints fixed.
  function shadows(T, root) {
    const sheet=document.createElement('canvas');
    sheet.width=sheet.height=768;
    const ctx=sheet.getContext('2d'), unit=64;
    ctx.translate(384,384);
    ctx.scale(unit,unit);
    ctx.lineCap='round';
    const a=new T.Vector3(),b=new T.Vector3();
    root.updateMatrixWorld();
    root.traverse(part=>{
      if (!part.name.startsWith('Seg')) return;
      part.getWorldPosition(a);
      part.children[0].getWorldPosition(b);
      const h=(a.y+b.y)*.5;
      ctx.lineWidth=.18+.33*h;
      ctx.filter='blur('+(2+10*h)+'px)';
      ctx.strokeStyle='rgba(0,0,0,'+(.96-.28*h)+')';
      ctx.beginPath();ctx.moveTo(a.x-.21*a.y,a.z+.12*a.y);
      ctx.lineTo(b.x-.21*b.y,b.z+.12*b.y);ctx.stroke();
    });
    ctx.filter='blur(23px)';
    ctx.fillStyle='rgba(0,0,0,.98)';
    ctx.beginPath();ctx.ellipse(-.13,.12,1.32,2.24,0,0,Math.PI*2);ctx.fill();
    const shadow=new T.Mesh(new T.PlaneGeometry(12,12),new T.MeshBasicMaterial({
      map:new T.CanvasTexture(sheet),transparent:true,depthWrite:false
    }));
    shadow.rotation.x=-Math.PI/2;
    root.add(shadow);
  }

  async function loadModel(T, small) {
    const loader = new T.GLTFLoader();
    if (location.protocol !== 'file:') {
      return loader.loadAsync('assets/models/sapphire'+(small ? '-lite' : '')+'.glb');
    }
    await new Promise((resolve,reject) => {
      const preview = document.createElement('script');
      preview.onload = resolve;
      preview.onerror = () => reject(new Error('Offline preview unavailable'));
      preview.src = 'assets/models/preview.js';
      document.head.append(preview);
    });
    const bytes = Uint8Array.from(atob(window.sapphirePreview), c => c.charCodeAt(0));
    delete window.sapphirePreview;
    const model = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return loader.parseAsync(await new Response(model).arrayBuffer(), '');
  }

  async function start(T) {
    const small = innerWidth < 910 || navigator.deviceMemory <= 4;
    const context=canvas.getContext('webgl2',{alpha:true,antialias:!small,powerPreference:'low-power'});
    if (!context) return;
    renderer = new T.WebGLRenderer({canvas,context,alpha:true,antialias:!small});
    renderer.debug.onShaderError=fallback;
    canvas.addEventListener('webglcontextlost',fallback,{once:true});
    const background=new Image();
    background.src='assets/images/habitat.webp';
    const [gltf]=await Promise.all([
      loadModel(T,small),background.decode()
    ]);
    if (motion.matches || failed || scrollY>stage.clientHeight*.65) return fallback();
    const world=new T.Scene(), camera=new T.PerspectiveCamera(25,1,.1,90);
    const root=gltf.scene.getObjectByName('Sapphire');
    const shell=velvet(T,false), filaments=velvet(T,true);
    const meshes=[], limbs=[];
    root.traverse(obj=>{
      if (obj.isMesh) meshes.push(obj);
      if (obj.name.startsWith('Limb')) {
        const tip = root.getObjectByName('Tip'+obj.name.slice(4));
        const axis=tip.getWorldPosition(new T.Vector3()).sub(obj.getWorldPosition(new T.Vector3())).normalize();
        limbs.push({obj,axis});
      }
    });
    shadows(T,root);
    for (const mesh of meshes) {
      if (mesh.name.startsWith('Eye')) {
        mesh.material=new T.ShaderMaterial({
          vertexShader:'varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader:'varying vec3 n;void main(){vec3 N=normalize(n);float d=dot(N,normalize(vec3(-.4,.5,.75)));gl_FragColor=vec4(vec3(.01,.02,.05)+vec3(.12,.17,.24)*max(N.y,0.)+vec3(1.0)*pow(max(d,0.),38.),1.);}'
        });
      } else {
        mesh.material=shell;
        if (mesh.name!=='OcularMount') groom(T,mesh,filaments,small ? .37 : 1);
      }
    }
    root.rotation.y=-.53;
    world.add(root);
    const dots=new T.BufferGeometry();
    dots.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:small?48:150},()=>Math.random()*15-7.5),3));
    const dust=new T.Points(dots,new T.PointsMaterial({size:.022,color:0xeac38a,transparent:true,opacity:.52,depthWrite:false}));
    world.add(dust);
    const intro=hero.querySelector('.intro'), note=hero.querySelector('.field-note');
    let width,height,distance,paused=false,active=true,time=0,progress=0,goal=0,last=0;
    let mx=0,my=0,x=0,y=0,quality=small?1:1.35,slow=0,samples=0;
    const target=new T.Vector3(0,.66,0);
    function resize() {
      width=frame.clientWidth;height=frame.clientHeight;
      if (!width || !height) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio,quality,1900/width));
      renderer.setSize(width,height,false);
      camera.aspect=width/height;
      const span=Math.min(width*(portrait.matches ? .91 : .545),height*1.06);
      distance=8.3*height/(span*2*Math.tan(camera.fov*Math.PI/360));
      camera.setViewOffset(width,height,portrait.matches?0:-width*.197,-height*.002,width,height);
      camera.updateProjectionMatrix();
      draw();
    }
    function draw(){
      const approach=smooth(progress/.39)-smooth((progress-.54)/.46);
      const arc=smooth((progress-.22)/.34)-smooth((progress-.56)/.44);
      const zoom=1+approach*(portrait.matches ? .18 : .27);
      const yaw=.24*arc+x*.045;
      const elevation=.61+.07*approach+y*.033;
      const radius=distance/zoom;
      camera.position.set(Math.sin(yaw)*Math.cos(elevation),Math.sin(elevation),Math.cos(yaw)*Math.cos(elevation));
      camera.position.multiplyScalar(radius).add(target);
      camera.lookAt(target);
      camera.rotateZ(-.12);
      for(const [i,{obj,axis}] of limbs.entries()){
        const angle=Math.sin(time*.88+i*2.35)*(.013+.024*Math.sin(time*.36+i)**8);
        obj.quaternion.setFromAxisAngle(axis,angle);
      }
      dust.position.y=Math.sin(time*.15)*.65;
      dust.rotation.y=time*.012;
      frame.style.setProperty('--magnify',String(zoom));
      frame.style.setProperty('--drift',(-yaw*3)+'%');
      renderer.render(world,camera);
    }
    function tick(now) {
      raf=0;
      if (!active || paused || failed || document.hidden) return;
      const elapsed=now-last;
      if (last && elapsed<2000) {
        if (elapsed>55) slow++;
        if (++samples===36) {
          if (slow>25) {
            if (quality<.85) return fallback();
            quality=.78;resize();
          }
          samples=slow=0;
        }
      }
      time+=Math.min(.05,elapsed/1000);last=now;
      const damping=1-Math.exp(-Math.min(elapsed,60)/110);
      x+=(mx-x)*damping;y+=(my-y)*damping;
      if(progress!==goal) {
        progress=Math.abs(goal-progress)<.0001 ? goal : progress+(goal-progress)*damping;
        updateText();
      }
      draw();
      raf=requestAnimationFrame(tick);
    }
    function resume(){
      last=0;
      if(!raf && !paused && active && !failed) raf=requestAnimationFrame(tick);
    }
    function update(value) {
      if (failed) return;
      goal=short.matches ? 0 : value;
    }
    function updateText() {
      const show=smooth((progress-.21)/.115);
      gsap.set(intro,{autoAlpha:1-smooth((progress-.08)/.14),y:-progress*44});
      gsap.set(note,{autoAlpha:show,y:(1-show)*26});
      gsap.set('.subject',{autoAlpha:1-show});
    }
    button.onclick=()=>{
      paused=!paused;
      button.textContent=paused?'▷':'Ⅱ';
      button.title=paused?'Resume motion':'Pause motion';
      button.setAttribute('aria-label',button.title);
      if (!paused) {
        update(timeline.progress);
        resume();
      } else {
        progress=0;
        updateText();
        draw();
      }
    };
    stage.addEventListener('pointermove',e=>{
      if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;}
    });
    stage.addEventListener('pointerleave',()=>{mx=my=0;});
    frame.append(canvas);
    resize();
    if (failed) return;
    hero.classList.add('live');
    button.hidden=false;
    gsap.registerPlugin(ScrollTrigger);
    timeline=ScrollTrigger.create({trigger:hero,start:'top top',end:()=>'+='+Math.max(1,hero.offsetHeight-stage.offsetHeight),
      onUpdate:self=>update(self.progress),onRefresh:self=>update(self.progress)});
    observer=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;resume();});
    observer.observe(stage);
    sizeObserver=new ResizeObserver(resize);
    sizeObserver.observe(frame);
    motion.addEventListener('change',fallback,{once:true});
    document.addEventListener('visibilitychange',resume);
    resume();
  }
})();
