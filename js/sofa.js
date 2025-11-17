export function createSofa(){
  const group = new THREE.Group();

  const bodyColor = 0xff5aa8;
  const cushionColor = 0xffbcd6;

  const baseMat = new THREE.MeshStandardMaterial({ color: bodyColor, metalness: 0.08, roughness: 0.6 });
  const baseGeo = new THREE.BoxGeometry(2.4, 0.4, 1.1);
  const base = new THREE.Mesh(baseGeo, baseMat);
  base.position.y = 0.45;
  base.castShadow = true;
  group.add(base);

  const backGeo = new THREE.BoxGeometry(2.4, 0.9, 0.3);
  const back = new THREE.Mesh(backGeo, baseMat);
  back.position.set(0, 0.95, -0.4);
  back.castShadow = true;
  group.add(back);

  const armGeo = new THREE.BoxGeometry(0.3, 0.6, 1.1);
  const leftArm = new THREE.Mesh(armGeo, baseMat);
  leftArm.position.set(-1.05, 0.6, 0);
  const rightArm = leftArm.clone();
  rightArm.position.set(1.05, 0.6, 0);
  group.add(leftArm, rightArm);

  const cushionMat = new THREE.MeshStandardMaterial({ color: cushionColor, roughness: 0.9 });
  const cGeo = new THREE.BoxGeometry(0.72, 0.3, 0.95);
  const c1 = new THREE.Mesh(cGeo, cushionMat); c1.position.set(-0.8, 0.78, 0.05);
  const c2 = new THREE.Mesh(cGeo, cushionMat); c2.position.set(0, 0.78, 0.05);
  const c3 = new THREE.Mesh(cGeo, cushionMat); c3.position.set(0.8, 0.78, 0.05);
  c1.castShadow = c2.castShadow = c3.castShadow = true;
  group.add(c1, c2, c3);

  return group;
}
