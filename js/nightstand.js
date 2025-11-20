import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export function createNightstand(){
  const group = new THREE.Group();

  const width = 1;
  const height = 1;
  const depth = 0.8;


  const body = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    new THREE.MeshStandardMaterial({
      color: 0xff2da8,
      metalness: 0.5,
      roughness: 0.3
    })
  );
  body.position.y = height / 2;
  group.add(body);


  const top = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.04, 0.04, depth + 0.04),
    new THREE.MeshStandardMaterial({
      color: 0xffc0e6,
      metalness: 0.2,
      roughness: 0.2
    })
  );
  top.position.y = height + 0.02;
  group.add(top);

  return group;
}
