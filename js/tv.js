export function createTV(){
  const group = new THREE.Group();

  const frameColor = 0x202020;
  const screenColor = 0x0b0b0b;
  const accent = 0xff2da8;

  const frameMat = new THREE.MeshStandardMaterial({ color: frameColor, metalness: 0.5, roughness: 0.4 });
  const frameGeo = new THREE.BoxGeometry(2.2, 1.3, 0.12);
  const frame = new THREE.Mesh(frameGeo, frameMat);
  frame.castShadow = true;
  group.add(frame);

  const screenMat = new THREE.MeshStandardMaterial({ color: screenColor, emissive: 0x101010, roughness: 0.7 });
  const screenGeo = new THREE.BoxGeometry(2.0, 1.0, 0.02);
  const screen = new THREE.Mesh(screenGeo, screenMat);
  screen.position.z = 0.065;
  group.add(screen);

  const logoMat = new THREE.MeshStandardMaterial({ color: accent });
  const logoGeo = new THREE.BoxGeometry(0.4, 0.06, 0.02);
  const logo = new THREE.Mesh(logoGeo, logoMat);
  logo.position.set(0, -0.62, 0.07);
  group.add(logo);

  const contentMat = new THREE.MeshStandardMaterial({ color: 0xffd6ec, emissive: 0xffc0e6, emissiveIntensity: 0.08, roughness: 0.9 });
  const contentGeo = new THREE.PlaneGeometry(1.8, 0.8);
  const content = new THREE.Mesh(contentGeo, contentMat);
  content.position.set(0, -0.02, 0.077);
  group.add(content);

  return group;
}
