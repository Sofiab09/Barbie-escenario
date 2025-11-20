// js/desk.js
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export function createDesk(){
  const group = new THREE.Group();

  const deskWidth = 3;
  const deskDepth = 1.5;
  const deskHeight = 1.0;

 
  const leftLeg = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, deskHeight, 0.2),
    new THREE.MeshStandardMaterial({
      color: 0xff2da8, 
      metalness: 0.5,
      roughness: 0.3
    })
  );
  leftLeg.position.set(-deskWidth/2 + 0.1, deskHeight/2, -deskDepth/2 + 0.1);
  group.add(leftLeg);

  const rightLeg = leftLeg.clone();
  rightLeg.position.x = deskWidth/2 - 0.1;
  group.add(rightLeg);

  const backLeg = leftLeg.clone();
  backLeg.position.z = deskDepth/2 - 0.1;
  group.add(backLeg);

  const backRightLeg = rightLeg.clone();
  backRightLeg.position.z = deskDepth/2 - 0.1;
  group.add(backRightLeg);

  
  const top = new THREE.Mesh(
    new THREE.BoxGeometry(deskWidth, 0.05, deskDepth),
    new THREE.MeshStandardMaterial({
      color: 0xff2da8,
      transparent: true,
      opacity: 0.5,
      metalness: 0.8,
      roughness: 0.1
    })
  );
  top.position.y = deskHeight + 0.025;
  group.add(top);

  return group;
}
