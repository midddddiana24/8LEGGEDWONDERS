// npm install --no-save three@0.180.0 esbuild@0.25.12
// npx esbuild tools/three-entry.js --bundle --format=iife --global-name=Habitat3D --minify --outfile=js/vendor/three.min.js
export {
  Scene, PerspectiveCamera, WebGLRenderer, Vector3, Color, BufferGeometry,
  Float32BufferAttribute, ShaderMaterial, LineSegments, CanvasTexture, Mesh,
  MeshBasicMaterial, PlaneGeometry, Points, PointsMaterial, SRGBColorSpace
} from 'three';
export { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
