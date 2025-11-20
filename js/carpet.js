import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export function createCarpet(){
  const carpetWidth = 3.5;  
  const carpetDepth = 2;  

  const geometry = new THREE.PlaneGeometry(carpetWidth, carpetDepth);
  const material = new THREE.MeshStandardMaterial({
    color: 0xffb6d6,         
    roughness: 0.9,
    metalness: 0.1,
    side: THREE.DoubleSide
  });

  const carpet = new THREE.Mesh(geometry, material);
  carpet.rotation.x = -Math.PI / 2;
  carpet.position.y = 0.03;         

  return carpet;
}
