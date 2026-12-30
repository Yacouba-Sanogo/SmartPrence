// Lecteur SmartPresence en 3D, à partir du modèle du boîtier (Boitier-3D).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import modele from './modele.js';

const octets = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer;
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const geometries = {};
const geometrie = (nom) => {
  if (geometries[nom]) return geometries[nom];
  const [p, i] = modele[nom];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(new Int16Array(octets(p)), (v) => v / 100), 3));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(octets(i)), 1));
  return (geometries[nom] = toCreasedNormals(g, 0.6));
};

const toile = (l, h) => Object.assign(document.createElement('canvas'), { width: l, height: h });
const texture = (c) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

const CRETES = [
  'M5.200 6.600A9 9 0 0 1 12 3.500c2.700 0 5 1.100 6.700 3',
  'M3.600 12.500c.3-3.600 3.700-6.300 8.400-6.300 4.900 0 8.300 3.100 8.300 7.300 0 1.500-.1 2.500-.4 3.700',
  'M5 17.200c.9-1.600 1-3 1.100-4.200.2-2.500 2.600-4.200 5.900-4.200 3.500 0 5.700 2.100 5.700 5 0 2.200-.3 4-.9 5.700',
  'M7.300 19.600c1.300-2.300 1.500-4.400 1.500-6 0-1.400 1.300-2.300 3.200-2.300s3.100 1 3.100 2.700c0 2.700-.6 5-1.600 7',
  'M12 14c0 2.700-.7 5-2 7',
];

export function creer(canvas, { ouvrable = false } = {}) {
  const rendu = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  rendu.setPixelRatio(Math.min(devicePixelRatio, 2));
  rendu.toneMapping = THREE.NeutralToneMapping;
  rendu.toneMappingExposure = 0.95;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(rendu);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.6;
  const camera = new THREE.PerspectiveCamera(26, 1, 10, 2000);

  const cle = new THREE.DirectionalLight('#ffffff', 1.7);
  cle.position.set(-120, 180, 260);
  const contre = new THREE.DirectionalLight('#5f9bff', 3.2);
  contre.position.set(220, 60, -60);
  const bas = new THREE.DirectionalLight('#3d6bff', .8);
  bas.position.set(-160, -160, 80);
  scene.add(cle, contre, bas);

  const mat = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.5, ...o });
  const pivot = new THREE.Group();
  const corps = new THREE.Group();
  corps.position.set(-47, -77, -16.5);
  pivot.add(corps);
  scene.add(pivot);

  const facade = new THREE.Group();
  const dos = new THREE.Group();
  const cartes = new THREE.Group();
  corps.add(facade, dos, cartes);
  const piece = (nom, groupe, m) => {
    const mesh = new THREE.Mesh(geometrie(nom), m);
    groupe.add(mesh);
    return mesh;
  };
  piece('coque', facade, mat('#1a4be0', { roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.28 }));
  piece('textes', facade, new THREE.MeshBasicMaterial({ color: '#cfdcff' }));
  piece('fond', dos, mat('#b9c1d1', { roughness: 0.55 }));
  piece('esp', cartes, mat('#10151f'));
  piece('esp_ant', cartes, mat('#c3c8d0', { metalness: 0.9, roughness: 0.3 }));
  piece('esp_usb', cartes, mat('#d8dce2', { metalness: 0.9, roughness: 0.25 }));
  piece('rtc', cartes, mat('#1d56b8'));
  piece('pile', cartes, mat('#dfe3ea', { metalness: 0.9, roughness: 0.25 }));
  piece('rtc_puce', cartes, mat('#15171c'));
  piece('capteur', facade, mat('#1b1e27', { roughness: 0.4 }));
  piece('oled', facade, mat('#05070f', { roughness: 0.2 }));
  piece('oled_pcb', facade, mat('#17694f'));
  const vert = piece('led_v', facade, mat('#1d9a63', { emissive: '#23ff9d', emissiveIntensity: 0.15 }));
  piece('led_r', facade, mat('#b8323c', { emissive: '#ff3040', emissiveIntensity: 0.12 }));
  piece('buzzer', facade, mat('#15161a'));
  piece('bouton', facade, mat('#e8ecf3', { metalness: 0.75, roughness: 0.22 }));

  const plan = (l, h, x, y, z, m) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(l, h), m);
    mesh.position.set(x, y, z);
    facade.add(mesh);
    return mesh;
  };

  // Afficheur
  const ecran = toile(1056, 608);
  const dessin = ecran.getContext('2d');
  const texEcran = texture(ecran);
  plan(33, 19, 47, 130, 31.75, new THREE.MeshBasicMaterial({ map: texEcran, toneMapped: false }));
  let lignes = ['SmartPresence', '08:05', 'Posez votre doigt', false];
  const afficher = (titre, gros, petit, ok = false) => {
    lignes = [titre, gros, petit, ok];
    dessin.fillStyle = '#04060d';
    dessin.fillRect(0, 0, 1056, 608);
    dessin.textAlign = 'center';
    dessin.fillStyle = ok ? '#5dffb9' : '#a9c6ff';
    dessin.font = '600 78px "IBM Plex Mono", monospace';
    dessin.fillText(titre, 528, 170);
    dessin.fillStyle = '#fff';
    dessin.font = `600 ${gros.length > 6 ? 98 : 190}px "IBM Plex Mono", monospace`;
    dessin.fillText(gros, 528, gros.length > 6 ? 325 : 365);
    dessin.fillStyle = '#a9c6ff';
    dessin.font = '600 66px "IBM Plex Mono", monospace';
    dessin.fillText(petit, 528, 480);
    texEcran.needsUpdate = true;
  };
  afficher(...lignes);
  document.fonts?.ready.then(() => afficher(...lignes));

  // Vitre du capteur
  const vitre = toile(340, 420);
  const v = vitre.getContext('2d');
  const fond = v.createLinearGradient(0, 0, 0, 420);
  fond.addColorStop(0, '#0d2a78');
  fond.addColorStop(1, '#040a20');
  v.fillStyle = fond;
  v.fillRect(0, 0, 340, 420);
  v.translate(26, 64);
  v.scale(12, 12);
  v.strokeStyle = '#7fb0ff';
  v.lineWidth = 1.15;
  v.lineCap = 'round';
  CRETES.forEach((d) => v.stroke(new Path2D(d)));
  const matVitre = new THREE.MeshBasicMaterial({ map: texture(vitre), toneMapped: false });
  plan(17, 21, 47, 97.5, 30.15, matVitre);
  const matRayon = new THREE.MeshBasicMaterial({ color: '#8dffcf', transparent: true, opacity: 0, toneMapped: false });
  const rayon = plan(17, 1, 47, 97.5, 30.4, matRayon);

  let cibleX = 0;
  let cibleY = 0;
  let ouverture = 0;
  let cibleOuverture = 0;
  let toucher = -9;
  let tour = ouvrable ? -0.75 : 0;
  let visible = false;
  let demande = 0;

  const dimensionner = () => {
    const { clientWidth: l, clientHeight: h } = canvas;
    if (!l || !h) return;
    rendu.setSize(l, h, false);
    camera.aspect = l / h;
    const haut = ouvrable ? 215 : 186;
    const large = ouvrable ? 235 : 142;
    camera.position.z = Math.max(haut, large / camera.aspect) / 2 / Math.tan((13 * Math.PI) / 180) + 16;
    camera.updateProjectionMatrix();
  };

  const image = (ms) => {
    demande = 0;
    const t = ms / 1000;
    const bal = calme ? 0 : Math.sin(t * 0.7);
    const but = ouvrable ? { x: 0.2 + cibleX, y: tour } : { x: 0.1 + cibleY * 0.22 + bal * 0.02, y: -0.42 + cibleX * 0.5 + bal * 0.06 };
    pivot.rotation.x += (but.x - pivot.rotation.x) * 0.08;
    pivot.rotation.y += (but.y - pivot.rotation.y) * 0.08;
    if (!ouvrable && !calme) pivot.position.y = Math.sin(t * 0.9) * 1.6;
    ouverture += (cibleOuverture - ouverture) * 0.09;
    facade.position.z = 42 * ouverture;
    dos.position.z = -62 * ouverture;
    cartes.position.z = -18 * ouverture;

    const e = t - toucher;
    const actif = e < 1.8;
    vert.material.emissiveIntensity = actif ? 3.2 : 0.15;
    matRayon.opacity = e < 0.7 ? 0.9 : 0;
    rayon.position.y = 107.5 - Math.min(1, e / 0.7) * 20;
    matVitre.color.set(actif ? '#7dffc8' : '#ffffff');
    rendu.render(scene, camera);
    if (visible) demande = requestAnimationFrame(image);
  };
  const lancer = () => { if (visible && !demande) demande = requestAnimationFrame(image); };

  new ResizeObserver(dimensionner).observe(canvas);
  new IntersectionObserver(([x]) => { visible = x.isIntersecting; lancer(); }, { rootMargin: '80px' }).observe(canvas);
  dimensionner();

  if (ouvrable) {
    let prise = null;
    canvas.addEventListener('pointerdown', (ev) => { prise = ev.clientX; canvas.setPointerCapture(ev.pointerId); });
    canvas.addEventListener('pointermove', (ev) => {
      if (prise === null) return;
      tour += (ev.clientX - prise) * 0.01;
      prise = ev.clientX;
    });
    const lacher = () => { prise = null; };
    canvas.addEventListener('pointerup', lacher);
    canvas.addEventListener('pointercancel', lacher);
    canvas.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowLeft') tour -= 0.2;
      if (ev.key === 'ArrowRight') tour += 0.2;
    });
  } else if (!calme) {
    addEventListener('pointermove', (ev) => {
      if (ev.pointerType === 'touch') return;
      cibleX = (ev.clientX / innerWidth) * 2 - 1;
      cibleY = (ev.clientY / innerHeight) * 2 - 1;
    }, { passive: true });
  }

  return {
    afficher,
    toucher: () => { toucher = performance.now() / 1000; },
    ouvrir: (x) => { cibleOuverture = x; },
  };
}
