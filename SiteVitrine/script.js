// Démonstration du lecteur : mêmes messages d'écran et même file d'attente que le firmware.
{
  const $ = (id) => document.getElementById(id);
  const personnes = [
    ['ENETP-B12-007', 'Aïssata, présente'],
    ['ENETP-B12-014', 'Moussa, présent'],
    ['ENETP-B12-021', 'Fanta, présente'],
    ['ENETP-B12-009', 'Oumar, présent'],
    ['ENETP-B12-032', 'Kadiatou, présente'],
  ];
  let suivant = 0;
  let enLigne = true;
  let file = [];
  let retour;

  const heure = (secondes) =>
    new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', ...(secondes && { second: '2-digit' }) });

  // Le lecteur 3D ; sans WebGL, une image prend sa place.
  const creer = (id, options) => {
    try {
      return Lecteur3D.creer($(id), options);
    } catch {
      $(id).parentElement.classList.add('sans3d');
      return { afficher() {}, toucher() {}, ouvrir() {} };
    }
  };
  const lecteur = creer('lecteur3d');
  const ouvert = creer('ouvert3d', { ouvrable: true });
  const ecran = lecteur.afficher;

  const attente = () =>
    ecran('SmartPresence', heure(), enLigne ? 'Posez votre doigt' : `Hors ligne  file ${file.length}`);

  const recevoir = ([reference, qui, quand], neuf = true) => {
    const li = document.createElement('li');
    if (neuf) li.className = 'neuf';
    for (const [balise, texte] of [['b', reference], ['time', quand], ['span', qui]]) {
      const el = document.createElement(balise);
      el.textContent = texte;
      li.append(el);
    }
    $('journal').prepend(li);
    while ($('journal').children.length > 3) $('journal').lastChild.remove();
  };

  const etat = () => {
    const n = file.length;
    $('etat').textContent = enLigne
      ? 'Il reçoit une référence et une heure, puis retrouve le nom.'
      : n
        ? `Réseau coupé : ${n} passage${n > 1 ? 's' : ''} en mémoire du lecteur.`
        : 'Réseau coupé : le lecteur garde les passages.';
  };

  const poser = () => {
    const passage = [...personnes[suivant++ % personnes.length], heure(true)];
    if (enLigne) recevoir(passage);
    else file.push(passage);
    etat();
    ecran('Présence relevée', passage[0], passage[2], true);
    lecteur.toucher();
    document.body.classList.add('ok');
    clearTimeout(retour);
    retour = setTimeout(() => {
      document.body.classList.remove('ok');
      attente();
    }, 1800);
  };

  $('lecteur3d').onclick = poser;
  $('poser').onclick = poser;
  $('reseau').onclick = () => {
    enLigne = !enLigne;
    $('reseau').setAttribute('aria-checked', enLigne);
    if (enLigne) {
      const n = file.length;
      file.forEach((p) => recevoir(p));
      file = [];
      etat();
      if (n) $('etat').textContent = `Réseau revenu : ${n} passage${n > 1 ? 's' : ''} transmis.`;
    } else etat();
    attente();
  };

  recevoir([...personnes[4], '08:03:41'], false);
  recevoir([...personnes[3], '08:04:18'], false);
  recevoir([...personnes[2], '08:05:02'], false);
  attente();
  setInterval(() => document.body.classList.contains('ok') || attente(), 15000);

  $('ouverture').oninput = (e) => ouvert.ouvrir(e.target.value / 100);
  ouvert.ouvrir($('ouverture').value / 100);

  // Écrans de l'application
  const vues = [...$('carrousel').children];
  const montrer = (n) => {
    vues.forEach((vue, i) => {
      vue.style.setProperty('--d', i - n);
      vue.style.setProperty('--a', Math.abs(i - n));
      vue.setAttribute('aria-pressed', i === n);
    });
    const { t, p } = vues[n].firstElementChild.dataset;
    $('ecran-t').textContent = t;
    $('ecran-p').textContent = p;
  };
  vues.forEach((vue, i) => (vue.onclick = () => montrer(i)));
  let depart = null;
  $('carrousel').onpointerdown = (e) => (depart = e.clientX);
  $('carrousel').onpointerup = (e) => {
    const ecart = e.clientX - depart;
    const n = vues.findIndex((x) => x.getAttribute('aria-pressed') === 'true');
    if (Math.abs(ecart) > 40) montrer(Math.max(0, Math.min(vues.length - 1, n - Math.sign(ecart))));
  };
  montrer(2);
}
