import { createBed } from './bed.js';
import { createTable } from './table.js';
import { createSofa } from './sofa.js';
import { createTV } from './tv.js';
import { addLights } from './lights.js';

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

const floorMat = new THREE.MeshStandardMaterial({ color: 0xff7fbc, metalness: 0.2, roughness: 0.5 });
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
sofa.position.set(3.5, 0, -1.5);
sofa.rotation.y = -Math.PI * 0.25;
scene.add(sofa);

const tv = createTV();
tv.position.set(0, 2.2, -4.95);
scene.add(tv);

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

sceneGroup.add(room);      // ya contiene piso y paredes
sceneGroup.add(bed);
sceneGroup.add(table);
sceneGroup.add(sofa);
sceneGroup.add(tv);


const clock = new THREE.Clock();

function animate(){
  const elapsed = clock.getElapsedTime();

// Oscilación suave entre -max y +max usando seno
  const maxAngle = Math.PI * 0.25; // 45 grados
  sceneGroup.rotation.y = Math.sin(elapsed * 0.5) * maxAngle;
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();
