// main.js - protótipo básico com Three.js
// Funcionalidades:
// - cena com dois "personagens" (caixas) e chão
// - movimento simples por teclado
// - ataque simples (escala rápida)
// - função buy(item) que abre WhatsApp com mensagem predefinida

let scene, camera, renderer;
let playerLeft, playerRight, clock;
let leftKeys = { a:false, d:false, attack:false };
let rightKeys = { left:false, right:false, attack:false };

init();
animate();

function init() {
  const canvas = document.getElementById('canvas');
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a1a2e);

  camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 6, 12);
  camera.lookAt(0,1,0);

  renderer = new THREE.WebGLRenderer({ canvas, antialias:true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;

  const light = new THREE.DirectionalLight(0xffffff, 1);
  light.position.set(5,10,5);
  scene.add(light);

  const ambient = new THREE.AmbientLight(0x888888);
  scene.add(ambient);

  // chão
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(40,40),
    new THREE.MeshStandardMaterial({ color:0x222233 })
  );
  ground.rotation.x = -Math.PI/2;
  ground.receiveShadow = true;
  scene.add(ground);

  // jogadores (placeholder: caixas). Substitua por glTF/GLB se quiser modelos reais
  const geom = new THREE.BoxGeometry(1,2,1);
  const matL = new THREE.MeshStandardMaterial({ color: 0xff6b6b });
  const matR = new THREE.MeshStandardMaterial({ color: 0x4ecdc4 });

  playerLeft = new THREE.Mesh(geom, matL);
  playerLeft.position.set(-2,1,0);
  playerLeft.castShadow = true;
  scene.add(playerLeft);

  playerRight = new THREE.Mesh(geom, matR);
  playerRight.position.set(2,1,0);
  playerRight.castShadow = true;
  scene.add(playerRight);

  // OBS: Aqui você pode carregar modelos glTF/GLB com GLTFLoader
  // const loader = new THREE.GLTFLoader();
  // loader.load('assets/player-left.glb', gltf => { ... });

  window.addEventListener('resize', onResize);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  clock = new THREE.Clock();
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function onKeyDown(e) {
  switch(e.key.toLowerCase()) {
    case 'a': leftKeys.a = true; break;
    case 'd': leftKeys.d = true; break;
    case ' ': leftKeys.attack = true; break;
    case 'arrowleft': rightKeys.left = true; break;
    case 'arrowright': rightKeys.right = true; break;
    case 'enter': rightKeys.attack = true; break;
  }
}

function onKeyUp(e) {
  switch(e.key.toLowerCase()) {
    case 'a': leftKeys.a = false; break;
    case 'd': leftKeys.d = false; break;
    case ' ': leftKeys.attack = false; break;
    case 'arrowleft': rightKeys.left = false; break;
    case 'arrowright': rightKeys.right = false; break;
    case 'enter': rightKeys.attack = false; break;
  }
}

function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();

  // movimentação simples
  if (leftKeys.a) playerLeft.position.x -= 3 * dt;
  if (leftKeys.d) playerLeft.position.x += 3 * dt;
  if (rightKeys.left) playerRight.position.x -= 3 * dt;
  if (rightKeys.right) playerRight.position.x += 3 * dt;

  // ataque: escala momentânea
  if (leftKeys.attack) {
    playerLeft.scale.y = 1.2;
  } else {
    playerLeft.scale.y += (1 - playerLeft.scale.y) * 10 * dt;
    if (Math.abs(playerLeft.scale.y - 1) < 0.01) playerLeft.scale.y = 1;
  }
  if (rightKeys.attack) {
    playerRight.scale.y = 1.2;
  } else {
    playerRight.scale.y += (1 - playerRight.scale.y) * 10 * dt;
    if (Math.abs(playerRight.scale.y - 1) < 0.01) playerRight.scale.y = 1;
  }

  // limites simples
  playerLeft.position.x = THREE.MathUtils.clamp(playerLeft.position.x, -9, 0);
  playerRight.position.x = THREE.MathUtils.clamp(playerRight.position.x, 0, 9);

  renderer.render(scene, camera);
}

// Função para compra via WhatsApp
function buy(itemName) {
  // Número: +55 12 98859-0174 (remova espaços e + para wa.me)
  const phone = "5512988590174";
  const message = `Olá! Quero comprar o item "${itemName}" do jogo Luta 3D. Por favor, me passam informações e preço.`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

// expõe buy em escopo global para uso nos botões do HTML
window.buy = buy;