import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export function createLamp(){
  const group = new THREE.Group();

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 0.1, 24),
    new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.6, roughness: 0.4 })
  );
  base.position.y = 0.05;
  group.add(base);

  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 2.5, 16),
    new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.5, roughness: 0.5 })
  );
  pole.position.y = 1.3;
  group.add(pole);


  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.6, 0.8, 32, 1, false),
    new THREE.MeshStandardMaterial({ color: 0xffc0dd, transparent: true, opacity: 0.85 })
  );
  shade.position.y = 2.2;
  group.add(shade);


  const bulb = new THREE.PointLight(0xffa3d0, 0.8, 6);
  bulb.position.y = 2.2;
  group.add(bulb);

  return group;
}
