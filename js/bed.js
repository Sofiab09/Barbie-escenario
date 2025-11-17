export function createBed(){
  const group = new THREE.Group();

  // Colores
  const mattressColor = 0xffc0e6;
  const frameColor = 0xff2da8;
  const pillowColor = 0xffe6f3;

  const bedWidthX = 3.6;   // ancho (X)
  const bedHeightY = 0.3;  // espesor del marco
  const bedLengthZ = 3.2;  // largo (Z) 

  const mattressWidthX = bedWidthX - 0.2; // pequeño margen del marco
  const mattressHeightY = 0.5;
  const mattressLengthZ = bedLengthZ - 0.2;

  // Base / marco
  const frameMat = new THREE.MeshStandardMaterial({ color: frameColor, metalness: 0.1, roughness: 0.6 });
  const frameGeo = new THREE.BoxGeometry(bedWidthX, bedHeightY, bedLengthZ);
  const frame = new THREE.Mesh(frameGeo, frameMat);
  frame.castShadow = true;
  frame.receiveShadow = true;
  frame.position.y = 0.45;
  group.add(frame);

  // Colchón
  const mattressMat = new THREE.MeshStandardMaterial({ color: mattressColor, metalness: 0.02, roughness: 0.9 });
  const mattressGeo = new THREE.BoxGeometry(mattressWidthX, mattressHeightY, mattressLengthZ);
  const mattress = new THREE.Mesh(mattressGeo, mattressMat);
  mattress.position.y = 0.9;
  mattress.castShadow = true;
  group.add(mattress);

  // Cabecera (pegada al lado “trasero” en Z)
  const headThicknessZ = 0.2;
  const headHeightY = 1.0;
  const headGeo = new THREE.BoxGeometry(bedWidthX, headHeightY, headThicknessZ);
  const head = new THREE.Mesh(headGeo, frameMat);
  head.position.set(0, 1.05, -(bedLengthZ/2 - headThicknessZ/2)); // -1.6 si bedLengthZ = 3.2
  group.add(head);

  // Almohadas (2)
  const pillowMat = new THREE.MeshStandardMaterial({ color: pillowColor, metalness: 0.01, roughness: 0.9 });
  const pillowGeo = new THREE.BoxGeometry(0.95, 0.22, 0.75);
  const pillowOffsetX = 0.7;
  const pillowOffsetZ = - (mattressLengthZ/2 - 0.45); // cerca de la cabecera, ajustado al nuevo largo

  const p1 = new THREE.Mesh(pillowGeo, pillowMat);
  p1.position.set(-pillowOffsetX, 1.15, pillowOffsetZ);

  const p2 = new THREE.Mesh(pillowGeo, pillowMat);
  p2.position.set(pillowOffsetX, 1.15, pillowOffsetZ);

  p1.castShadow = p2.castShadow = true;
  group.add(p1, p2);

  return group;
}
