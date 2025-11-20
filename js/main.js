import { createBed } from './bed.js';
import { createTable } from './table.js';
import { createSofa } from './sofa.js';
import { createTV } from './tv.js';
import { addLights } from './lights.js';
import { createLamp } from './lamp.js';
import { createWindow } from './window.js';
import { createCarpet } from './carpet.js';
import { createCloset } from './closet.js';
import { createNightstand } from './nightstand.js';
import { createRoundCarpet } from './roundCarpet.js';
import { createDesk } from './desk.js';

const canvas = document.getElementById('three-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffeff8);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 200);
camera.position.set(0, 4.5, 8);

const room = new THREE.Group();
scene.add(room);

const floorMat = new THREE.MeshStandardMaterial({ color: 0xff7fbc, metalness: 0.5, roughness: 0.5,  side: THREE.DoubleSide});
const floorGeo = new THREE.BoxGeometry(12, 0.1, 10);
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.receiveShadow = true;
floor.position.y = 0;
room.add(floor);

const wallMat = new THREE.MeshStandardMaterial({ color: 0xffc0dd, side: THREE.BackSide });
const backWallGeo = new THREE.BoxGeometry(12, 6, 0.1);
const backWall = new THREE.Mesh(backWallGeo, wallMat);
backWall.position.set(0, 3, -5);
room.add(backWall);

const rightWallGeo = new THREE.BoxGeometry(0.1, 6, 10);
const rightWall = new THREE.Mesh(rightWallGeo, wallMat);
rightWall.position.set(6, 3, 0);
room.add(rightWall);

const leftWallGeo = new THREE.BoxGeometry(0.1, 6, 10);
const leftWall = new THREE.Mesh(leftWallGeo, wallMat);
leftWall.position.set(-6, 3, 0);
room.add(leftWall);

const bed = createBed();
bed.position.set(-3, 0, -2);
scene.add(bed);

const table = createTable();
table.position.set(1.5, 0, 1.5);
scene.add(table);

const sofa = createSofa();
sofa.position.set(3.5, 0, 3);
sofa.rotation.y = -Math.PI * -5.3;

scene.add(sofa);

const tv = createTV();
tv.position.set(1.8, 3, -4.95);
tv.scale.set(2, 1.5, 1); 

scene.add(tv);

const desk = createDesk();
desk.position.set(2.5, 0, -3.2);

const lamp = createLamp();
lamp.position.set(-5.5, 0, -3.2); 
scene.add(lamp);

const windowRect = createWindow();
windowRect.rotation.y = Math.PI / 2;
windowRect.position.set(-5.8, 3, 0); 


const nightstand = createNightstand();
nightstand.position.set(-0.5 , 0, -2.9);

const carpet = createCarpet();
carpet.position.set(-3, 0.2, 1.5); 
scene.add(carpet);

const closet = createCloset();
closet.position.set(5, 1.9, -1.5);
closet.rotation.set(0,4.8,0)
scene.add(closet);


const lampClone = lamp.clone();
lampClone.position.set(5, 0, 2);

const roundCarpet = createRoundCarpet();
roundCarpet.position.set(3, 0.2, 3);

addLights(scene);

camera.position.set(0, 5, 10);
camera.lookAt(0, 1.5, 0);

window.addEventListener('resize', onResize);
function onResize(){
  const w = window.innerWidth, h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}

const sceneGroup = new THREE.Group();
scene.add(sceneGroup);

sceneGroup.add(room);      
sceneGroup.add(bed);
sceneGroup.add(table);
sceneGroup.add(sofa);
sceneGroup.add(tv);
sceneGroup.add(carpet);
sceneGroup.add(lamp);
sceneGroup.add(windowRect);
sceneGroup.add(closet);
sceneGroup.add(nightstand);
sceneGroup.add(lampClone);
sceneGroup.add(roundCarpet);
sceneGroup.add(desk);

const clock = new THREE.Clock();

function animate(){
  const elapsed = clock.getElapsedTime();


  const maxAngle = Math.PI * 0.25; 
  sceneGroup.rotation.y = Math.sin(elapsed * 0.5) * maxAngle;
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();
