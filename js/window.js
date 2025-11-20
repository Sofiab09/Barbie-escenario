import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export function createWindow(){
  const group = new THREE.Group();

  const frameWidth = 5;
  const frameHeight = 3;
  const frameDepth = 0.1;

  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(frameWidth, frameHeight, frameDepth),
    new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.2, roughness: 0.7 })
  );
  group.add(frame);


  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(frameWidth - 0.3, frameHeight - 0.3),
    new THREE.MeshStandardMaterial({ color: 0x87ceeb, transparent: true, opacity: 0.5 })
  );
  glass.position.z = 0.06;
  group.add(glass);

  return group;
}
