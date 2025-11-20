import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export function createCloset(){
  const group = new THREE.Group();

  const closetWidth = 3.6;
  const closetHeight = 3.2;
  const closetDepth = 0.6;


  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(closetWidth, closetHeight, closetDepth),
    new THREE.MeshStandardMaterial({
      color: 0xff2da8,
      metalness: 0.6,
      roughness: 0.3
    })
  );
  group.add(frame);


  const leftDoor = new THREE.Mesh(
    new THREE.PlaneGeometry(closetWidth / 2 - 0.05, closetHeight - 0.2),
    new THREE.MeshStandardMaterial({
      color: 0xffc0e6,
      transparent: true,
      opacity: 0.5,
      roughness: 0.2
    })
  );
  leftDoor.position.set(-closetWidth / 4, 0, closetDepth / 2 + 0.01);
  group.add(leftDoor);


  const rightDoor = leftDoor.clone();
  rightDoor.position.x = closetWidth / 4;
  group.add(rightDoor);

  return group;
}
