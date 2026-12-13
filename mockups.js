/* BUBU Care — procedural 3D product mockups (Three.js) */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const FACE_COLORS = {
  'Pip the Penguin':'#3E5C76', 'Bobo the Bear':'#C08A5A', 'Dodo the Duck':'#FFD94D',
  'Bella the Bunny':'#C9B3EC', 'Dino the Dinosaur':'#7CC24A'
};

function labelTexture(p){
  const W = 1024, H = 1024;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = p.body; x.fillRect(0,0,W,H);
  /* subtle vertical sheen bands */
  const sheen = x.createLinearGradient(0,0,W,0);
  sheen.addColorStop(0,'rgba(255,255,255,0)');
  sheen.addColorStop(.5,'rgba(255,255,255,.18)');
  sheen.addColorStop(1,'rgba(110,31,42,.05)');
  x.fillStyle = sheen; x.fillRect(0,0,W,H);

  const cx = W/2;
  /* tan blob logo */
  x.save();
  x.translate(cx, 305); x.rotate(-0.035);
  x.fillStyle = '#E8C39A';
  x.beginPath(); x.ellipse(0,0,148,78,0,0,Math.PI*2); x.fill();
  x.fillStyle = '#FFFFFF';
  x.font = '900 84px Nunito, sans-serif';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('BUBU', 0, 6);
  x.restore();

  /* character face */
  const fy = 505;
  x.fillStyle = FACE_COLORS[p.friend] || '#E8C39A';
  x.beginPath(); x.arc(cx, fy, 74, 0, Math.PI*2); x.fill();
  x.fillStyle = 'rgba(255,253,248,.85)';
  x.beginPath(); x.ellipse(cx, fy+26, 42, 32, 0, 0, Math.PI*2); x.fill();
  x.fillStyle = '#33302B';
  x.beginPath(); x.arc(cx-26, fy-12, 9, 0, Math.PI*2); x.fill();
  x.beginPath(); x.arc(cx+26, fy-12, 9, 0, Math.PI*2); x.fill();
  x.fillStyle = '#FFFFFF';
  x.beginPath(); x.arc(cx-23, fy-15, 3.4, 0, Math.PI*2); x.fill();
  x.beginPath(); x.arc(cx+29, fy-15, 3.4, 0, Math.PI*2); x.fill();
  x.strokeStyle = '#5C3A2E'; x.lineWidth = 6; x.lineCap = 'round';
  x.beginPath(); x.arc(cx, fy+16, 20, 0.15*Math.PI, 0.85*Math.PI); x.stroke();
  x.fillStyle = 'rgba(246,184,193,.85)';
  x.beginPath(); x.arc(cx-48, fy+14, 11, 0, Math.PI*2); x.fill();
  x.beginPath(); x.arc(cx+48, fy+14, 11, 0, Math.PI*2); x.fill();

  /* product name */
  x.fillStyle = p.label; x.textAlign = 'center';
  x.font = '900 58px Nunito, sans-serif';
  x.fillText('Kids', cx, 695);
  x.font = `900 ${p.short.length > 9 ? 50 : 62}px Nunito, sans-serif`;
  x.fillText(p.short, cx, 778);
  x.font = '700 33px Nunito, sans-serif';
  x.globalAlpha = .82;
  x.fillText(p.labelSub, cx, 852);
  x.globalAlpha = .65;
  x.font = '800 38px Nunito, sans-serif';
  x.fillText(p.size, cx, 950);
  x.globalAlpha = 1;

  /* stars + bubbles */
  x.fillStyle = '#F5C93F';
  [[cx+175,330,17],[cx-185,520,13],[cx+168,640,11]].forEach(([sx,sy,r])=>{
    x.save(); x.translate(sx,sy); x.beginPath();
    for(let i=0;i<10;i++){
      const a = i*Math.PI/5 - Math.PI/2, rr = i%2 ? r*.45 : r;
      x[i?'lineTo':'moveTo'](Math.cos(a)*rr, Math.sin(a)*rr);
    }
    x.closePath(); x.fill(); x.restore();
  });
  x.fillStyle = 'rgba(255,255,255,.5)';
  [[cx-170,300,14],[cx-138,355,9],[cx+182,470,11]].forEach(([bx,by,r])=>{
    x.beginPath(); x.arc(bx,by,r,0,Math.PI*2); x.fill();
  });

  /* back-of-pack fine print (wraps to the rear) */
  x.fillStyle = 'rgba(92,58,46,.4)';
  [150,195,240,285,330].forEach((y,i)=>{
    const w = 300 - (i%3)*55;
    x.fillRect(W-40-w/2-130, y+430, w, 13);
    x.fillRect(40+130-w/2, y+430, w, 13);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.offset.x = 0.32;              /* design centre faces +Z */
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function plastic(color, rough = 0.32){
  return new THREE.MeshPhysicalMaterial({
    color, roughness: rough, metalness: 0,
    clearcoat: 0.65, clearcoatRoughness: 0.35
  });
}


function remapV(geo, y0, y1){
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for(let i=0;i<pos.count;i++){
    uv.setY(i, THREE.MathUtils.clamp((pos.getY(i)-y0)/(y1-y0), 0, 1));
  }
  uv.needsUpdate = true;
  return geo;
}

export function createBottle(p){
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: labelTexture(p), roughness: 0.34, metalness: 0,
    clearcoat: 0.6, clearcoatRoughness: 0.4
  });
  const accent = plastic(new THREE.Color(p.pump), 0.28);

  if(p.type === 'pump'){
    const pts = [];
    pts.push(new THREE.Vector2(0.001, 0));
    pts.push(new THREE.Vector2(0.52, 0));
    pts.push(new THREE.Vector2(0.60, 0.10));
    pts.push(new THREE.Vector2(0.62, 0.45));
    pts.push(new THREE.Vector2(0.62, 1.85));
    pts.push(new THREE.Vector2(0.58, 2.08));
    pts.push(new THREE.Vector2(0.40, 2.26));
    pts.push(new THREE.Vector2(0.24, 2.34));
    pts.push(new THREE.Vector2(0.24, 2.44));
    const body = new THREE.Mesh(remapV(new THREE.LatheGeometry(pts, 72), 0, 2.44), bodyMat);
    g.add(body);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.30, 48), accent);
    collar.position.y = 2.56; g.add(collar);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.34, 32), accent);
    stem.position.y = 2.86; g.add(stem);
    const head = new THREE.Group();
    const headBar = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.55, 8, 24), accent);
    headBar.rotation.z = Math.PI/2;
    headBar.position.x = 0.24;
    head.add(headBar);
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.10, 0.22, 24), accent);
    nozzle.position.set(0.58, -0.10, 0);
    head.add(nozzle);
    head.position.y = 3.06;
    head.rotation.y = -0.5;
    g.add(head);
    g.userData.height = 3.2;
  } else {
    const pts = [];
    pts.push(new THREE.Vector2(0.001, 0.34));
    pts.push(new THREE.Vector2(0.50, 0.34));
    pts.push(new THREE.Vector2(0.58, 0.55));
    pts.push(new THREE.Vector2(0.62, 1.30));
    pts.push(new THREE.Vector2(0.60, 2.30));
    pts.push(new THREE.Vector2(0.52, 2.78));
    pts.push(new THREE.Vector2(0.30, 2.96));
    pts.push(new THREE.Vector2(0.001, 3.0));
    const body = new THREE.Mesh(remapV(new THREE.LatheGeometry(pts, 72), 0.30, 3.0), bodyMat);
    body.scale.z = 0.74;                       /* flattened tube */
    g.add(body);
    const crimp = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.16, 0.10), accent);
    crimp.position.y = 3.02; g.add(crimp);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.36, 48), accent);
    cap.position.y = 0.18; cap.scale.z = 0.82; g.add(cap);
    g.userData.height = 3.1;
  }
  g.traverse(o=>{ if(o.isMesh){ o.castShadow = false; o.receiveShadow = false; } });
  return g;
}

export function makeRenderer(canvas, alpha = true){
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  return renderer;
}

export function studioScene(renderer){
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xfff2e0, 1.6);
  key.position.set(3.5, 6, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xd8ecff, 0.7);
  rim.position.set(-5, 3, -4);
  scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xfff6ec, 0xe8c39a, 0.5));
  return scene;
}

export function blobShadow(radius = 0.85, opacity = 0.28){
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  const grad = x.createRadialGradient(128,128,10,128,128,128);
  grad.addColorStop(0, `rgba(110,31,42,${opacity})`);
  grad.addColorStop(1, 'rgba(110,31,42,0)');
  x.fillStyle = grad; x.fillRect(0,0,256,256);
  const tex = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(radius*2, radius*2),
    new THREE.MeshBasicMaterial({map:tex, transparent:true, depthWrite:false})
  );
  mesh.rotation.x = -Math.PI/2;
  mesh.position.y = 0.01;
  return mesh;
}

/* Render one bottle to a PNG data URL (for product cards) */
export function renderMockup(p, w = 640, h = 800){
  const canvas = document.createElement('canvas');
  const renderer = makeRenderer(canvas, true);
  renderer.setSize(w, h, false);
  const scene = studioScene(renderer);
  const camera = new THREE.PerspectiveCamera(32, w/h, 0.1, 100);
  camera.position.set(1.15, 2.05, 7.4);
  camera.lookAt(0, 1.5, 0);
  const bottle = createBottle(p);
  bottle.rotation.y = -0.16;
  bottle.rotation.z = 0.045;
  scene.add(bottle);
  scene.add(blobShadow(0.95, 0.30));
  renderer.render(scene, camera);
  const url = canvas.toDataURL('image/png');
  renderer.dispose();
  return url;
}
