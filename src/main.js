import * as three from "three"
import { OrbitControls } from "three/examples/jsm/Addons.js"
import { flattenJSON } from "three/src/animation/AnimationUtils.js";
import { shadow } from "three/tsl";
import { MOUSE } from "three/webgpu";
import { Pane } from "tweakpane"
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';


const loader=new GLTFLoader()
const texture=new three.TextureLoader();
const light=new three.AmbientLight(0xffffff,0.9)
const plight = new three.SpotLight(0xffffff,100,200,1)
const shelper=new three.SpotLightHelper(plight,'red')
plight.castShadow=true
// console.log(monkey)
const flat=new three.PlaneGeometry(3,3,10,10)
 const test=texture.load('static/texture/ravine-cliff-bl/ravine-cliff_albedo.png')
 const normal=texture.load('static/texture/ravine-cliff-bl/ravine-cliff_normal-ogl.png')
 const ao =texture.load('static/texture/ravine-cliff-bl/ravine-cliff_ao.png')
var aratio=window.innerWidth/window.innerHeight;
const camera=new three.PerspectiveCamera(30,aratio,0.5,100);;
const canvas=document.getElementById('app');
const controls=new OrbitControls(camera,canvas);
controls.autoRotate=true
controls.enableDamping=true;
const scene=new three.Scene();
camera.position.set(0,0,6);
plight.position.x=4
plight.castShadow=true
// plight.add(shelper)

const geo=new three.BoxGeometry(1,1,1);
const mat=new three.MeshStandardMaterial();
const mat1=new three.MeshStandardMaterial();
const plane=new three.Mesh(flat,mat1)
mat.color=new three.Color("white");
// mat.map=test
// mat.normalScale.set(100,200,200)
mat1.wireframe=true
mat.wireframe=true
const cube=new three.Mesh(geo,mat);
cube.castShadow=true
scene.add(cube);
scene.castShadow=true
scene.add(plane)
// scene.add(shelper)
plane.receiveShadow=true
scene.background = new three.CubeTextureLoader()
	.setPath( 'static/texture/cubemap_images/' )
  .load( [
    '_px.png',
    '_nx.png',
    '_py.png',
    '_ny.png',
    '_pz.png',
    '_nz.png'
  ] );

scene.add(plight)
scene.add(light)
let mixer;
loader.load('static/texture/human.glb', function ( gltf ) {
 const model =gltf.scene
	scene.add( model );
 mixer=new three.AnimationMixer(model);
 const clips=gltf.animations
 clips.forEach((clip)=>{
      const action=mixer.clipAction(clip)
      action.play();
 })

}, undefined, function ( error ) {

	console.error( error );

} );
const renderer=new three.WebGLRenderer({canvas:canvas,antialias:true});
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.render(scene,camera);
window.addEventListener('resize',()=>{
  camera.aspect=window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  // renderer.setSize(window.innerWidth,window.innerHeight);
  canvas.style.width="100vw";
  canvas.style.height="100vh"
})
window.addEventListener('mousemove',()=>{
  console.log(cube,plane)
})
plane.castShadow=true
console.log(Math.PI)
const pane=new Pane()
mat1.side=three.DoubleSide
pane.addBinding(
  mat, 'normalScale',
  {min: 0, max: 100, step: 10}
);
plane.rotateX(0.5*Math.PI)
const clock=new three.Clock();
const loop=()=>{
  if(mixer)
  mixer.update(clock.getDelta())
  renderer.render(scene,camera);
  controls.update();
 
  // cube.position.z=Math.cos(6*clock.getElapsedTime())
  // cube.position.x=Math.sin(6*clock.getElapsedTime())
  window.requestAnimationFrame(loop)
}
loop();




