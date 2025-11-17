export function createTable(){
  const group = new THREE.Group();

  const topMat = new THREE.MeshStandardMaterial({ color: 0xff2da8, metalness: 0.12, roughness: 0.45 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0xffb6d6, metalness: 0.05, roughness: 0.85 });

  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.12, 48), topMat);
  top.position.y = 0.75;
  top.castShadow = true;
  top.receiveShadow = true;
  group.add(top);

  const legGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.7, 16);
  const angles = [0, (2*Math.PI)/3, (4*Math.PI)/3];
  angles.forEach((a)=>{
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(Math.cos(a)*0.5, 0.35, Math.sin(a)*0.5);
    leg.castShadow = true;
    group.add(leg);
  });

  const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.24, 20), new THREE.MeshStandardMaterial({ color: 0xffe6f3 }));
  vase.position.y = 0.92;
  vase.castShadow = true;
  group.add(vase);

  return group;
}
