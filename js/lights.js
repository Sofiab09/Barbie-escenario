export function addLights(scene){
  const ambient = new THREE.AmbientLight(0xffffff, 1);
  scene.add(ambient);

  const dir = new THREE.DirectionalLight(0xffffff, 0.8);
  dir.position.set(4, 8, 5);
  dir.castShadow = true;
  dir.shadow.mapSize.set(1024, 1024);
  dir.shadow.camera.near = 0.5;
  dir.shadow.camera.far = 20;
  dir.shadow.camera.left = -6;
  dir.shadow.camera.right = 6;
  dir.shadow.camera.top = 6;
  dir.shadow.camera.bottom = -6;
  scene.add(dir);

  const fill = new THREE.PointLight(0xffa3d0, 0.35, 12);
  fill.position.set(-3, 3, 3);
  scene.add(fill);

  const spot = new THREE.PointLight(0xffc0e6, 0.25, 6);
  spot.position.set(1.5, 1.8, 1.5);
  scene.add(spot);
}
