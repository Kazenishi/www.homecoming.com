/* ==========================================================================
   HOMECOMING — script unique
   Aucune dépendance. Ouvrez index.html, ça marche.

   ┌──────────────────────────────────────────────────────────────────────┐
   │  TOUT CE QUI EST À REMPLACER SE TROUVE DANS LES BLOCS CI-DESSOUS      │
   │  CONFIG       → coordonnées, WhatsApp, e-mail, chiffres, budgets      │
   │  BIENS        → les maisons à vendre et à louer                       │
   │  TEMOIGNAGES  → les avis clients                                      │
   │  FAQ          → les questions fréquentes                              │
   │  Rien d’autre dans ce fichier n’a besoin d’être modifié.             │
   └──────────────────────────────────────────────────────────────────────┘
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. CONFIG — À REMPLACER PAR LES VRAIES INFORMATIONS DE L’AGENCE
   -------------------------------------------------------------------------- */
const CONFIG = {

  // ⚠️ NUMÉRO WHATSAPP — chiffres uniquement, indicatif pays compris, sans "+".
  //    Haïti = 509. Exemple : le numéro +509 3712 3456 s’écrit '50937123456'.
  //    Tant que cette valeur n’est pas remplacée, les formulaires préviennent
  //    le visiteur au lieu d’ouvrir une conversation dans le vide.
  whatsapp: '509XXXXXXXX',

  // ⚠️ Un ou plusieurs numéros, chacun entre guillemets, séparés par des virgules.
  telephones: ['+509 0000 0000'],

  // ⚠️ L’adresse qui reçoit les demandes envoyées « par e-mail ».
  email: 'bonjour@homecoming.ht',

  // Identifiant Formspree (facultatif, voir le README).
  //  - Vide '' : le bouton « E-mail » ouvre la messagerie du visiteur avec
  //    la demande déjà rédigée, adressée à CONFIG.email.
  //  - Rempli (ex. 'xyzabcde') : la demande arrive directement dans votre
  //    boîte, sans que le visiteur quitte le site.
  formspree: '',

  // ⚠️ Adresse et horaires de l’agence, affichés dans le pied de page.
  adresse:  'Rue Panaméricaine, Pétion-Ville, Haïti',
  horaires: 'Du lundi au samedi, de 8 h à 17 h',

  // Liens complets (https://…). Laissez vide '' pour masquer l’icône.
  instagram: '',
  facebook:  '',

  // La maison mise en avant sur la grande photo d’accueil :
  // l'« id » EXACT d’un bien de la liste BIENS ci-dessous.
  vedette: 'villa-les-flamboyants',

  // ⚠️ Les chiffres de « Notre promesse » — exemples à remplacer par les vrais.
  chiffres: [
    { valeur: 350, suffixe: '+',     libelle: 'familles relogées' },
    { valeur: 120, suffixe: '+',     libelle: 'maisons vérifiées chaque année' },
    { valeur: 12,  suffixe: ' ans',  libelle: "d’expérience sur le terrain" },
    { valeur: 98,  suffixe: ' %',    libelle: 'de clients qui nous recommandent' }
  ],

  // Les paliers de budget proposés dans la recherche, les filtres et le
  // formulaire « maison idéale ». En dollars US ; la location est par mois.
  budgets: {
    vente:    [100000, 150000, 250000, 350000],
    location: [600, 1000, 1500, 2500]
  }
};


/* --------------------------------------------------------------------------
   2. BIENS — LES MAISONS. ⚠️ Exemples : à remplacer par les vrais biens.

   id           identifiant unique, en minuscules et sans espace
   transaction  'vente' ou 'location'
   type         'Maison', 'Appartement' ou 'Villa' (ou un nouveau type :
                il apparaît tout seul dans les filtres)
   quartier     les filtres et le formulaire se construisent à partir d’ici
   prix         nombre entier en dollars US, sans espace. Pour une location,
                c’est le loyer mensuel.
   surface      en m². terrain (facultatif) en m².
   etiquette    petit badge sur la photo (facultatif) : 'Nouveau', 'Prix réduit'…
   photos       noms de fichiers dans ressources/images/. La première est la
                photo de la carte ; les suivantes défilent dans la fiche.
   -------------------------------------------------------------------------- */
const BIENS = [
  {
    id: 'villa-les-flamboyants', nom: 'Villa Les Flamboyants',
    transaction: 'vente', type: 'Villa', quartier: 'Thomassin',
    chambres: 4, sallesDeBain: 3, surface: 260, terrain: 650, prix: 245000,
    etiquette: 'Nouveau',
    photos: ['bien-thomassin.jpg', 'salon-1.jpg', 'cuisine-1.jpg', 'chambre-1.jpg', 'sdb-1.jpg'],
    texte: "Sur les hauteurs de Thomassin, là où l’air fraîchit le soir. De grandes baies s’ouvrent sur la piscine, la cuisine est entièrement équipée, et la galerie couverte attend les dîners en famille.",
    atouts: ['Piscine', 'Panneaux solaires et inverter', 'Citerne de 10 000 gallons', 'Parking pour 3 voitures', 'Guérite et gardien', "Route asphaltée jusqu’au portail"]
  },
  {
    id: 'la-maison-blanche', nom: 'La Maison Blanche',
    transaction: 'location', type: 'Maison', quartier: 'Delmas',
    chambres: 3, sallesDeBain: 2, surface: 150, prix: 950,
    etiquette: 'Disponible',
    photos: ['bien-delmas.jpg', 'salon-3.jpg', 'cuisine-1.jpg', 'chambre-2.jpg'],
    texte: "Une maison claire et facile à vivre, à deux minutes de la route de Delmas. Trois chambres, une cour fermée pour la voiture, et le calme d’une impasse.",
    atouts: ['Cour fermée', 'Inverter', 'Citerne', 'Proche des commerces', 'Impasse calme', 'Libre tout de suite']
  },
  {
    id: 'maison-des-palmiers', nom: 'Maison des Palmiers',
    transaction: 'vente', type: 'Maison', quartier: 'Tabarre',
    chambres: 3, sallesDeBain: 2, surface: 165, terrain: 400, prix: 129000,
    etiquette: 'Prête à emménager',
    photos: ['bien-tabarre.jpg', 'salon-1.jpg', 'salle-a-manger.jpg', 'chambre-3.jpg', 'sdb-1.jpg'],
    texte: "Une maison de plain-pied à Tabarre, avec sa galerie, ses palmiers et un jardin où les enfants peuvent jouer. Refaite à neuf l’an dernier : il n’y a plus qu’à poser les valises.",
    atouts: ['Galerie couverte', 'Jardin', 'Refaite à neuf', 'Panneaux solaires', 'Citerne', "Proche de l’aéroport"]
  },
  {
    id: 'appartement-belle-vue', nom: 'Appartement Belle Vue',
    transaction: 'location', type: 'Appartement', quartier: 'Pétion-Ville',
    chambres: 2, sallesDeBain: 2, surface: 110, prix: 1200,
    etiquette: 'Nouveau',
    photos: ['bien-bellevue.jpg', 'salon-4.jpg', 'cuisine-1.jpg', 'chambre-3.jpg', 'sdb-2.jpg'],
    texte: "Un duplex lumineux dans une petite résidence sécurisée de Pétion-Ville, avec accès à la piscine commune. Ses grandes baies vitrées ouvrent sur les mornes.",
    atouts: ['Accès à la piscine', 'Résidence sécurisée', 'Électricité 24 h / 24', 'Parking', 'Proche des restaurants', 'Duplex']
  },
  {
    id: 'maison-des-amandiers', nom: 'Maison des Amandiers',
    transaction: 'vente', type: 'Maison', quartier: 'Laboule',
    chambres: 3, sallesDeBain: 2, surface: 180, terrain: 450, prix: 159000,
    etiquette: 'Meilleur prix',
    photos: ['bien-laboule.jpg', 'terrasse.jpg', 'cuisine-1.jpg', 'chambre-3.jpg', 'sdb-1.jpg'],
    texte: "Des murs couleur terre, un bassin entouré de pierre et un grand jardin à l’ombre des amandiers. Une maison chaleureuse à Laboule, à quinze minutes de Pétion-Ville.",
    atouts: ['Bassin', 'Grand jardin arboré', 'Panneaux solaires', 'Citerne', 'Cuisine ouverte sur la terrasse', 'Proche des écoles']
  },
  {
    id: 'la-petite-maison-bleue', nom: 'La Petite Maison Bleue',
    transaction: 'vente', type: 'Maison', quartier: 'Croix-des-Bouquets',
    chambres: 2, sallesDeBain: 1, surface: 95, terrain: 300, prix: 68000,
    etiquette: 'Premier achat',
    photos: ['bien-croix-des-bouquets.jpg', 'salon-3.jpg', 'cuisine-1.jpg', 'chambre-2.jpg'],
    texte: "Une maison simple et soignée, avec sa barrière blanche et sa cour. Le bon point de départ pour un premier achat, sur un terrain qui laisse la place d’agrandir plus tard.",
    atouts: ['Cour et barrière', 'Terrain de 300 m²', "Possibilité d’agrandir", 'Citerne', 'Quartier résidentiel', 'Papiers vérifiés']
  },
  {
    id: 'maison-du-morne', nom: 'Maison du Morne',
    transaction: 'vente', type: 'Maison', quartier: 'Pèlerin',
    chambres: 4, sallesDeBain: 3, surface: 210, terrain: 500, prix: 189000,
    etiquette: 'Prête à emménager',
    photos: ['bien-pelerin.jpg', 'salon-2.jpg', 'salle-a-manger.jpg', 'chambre-2.jpg', 'sdb-2.jpg'],
    texte: "Une maison à étage au fond d’une rue calme de Pèlerin, entourée de palmiers. Le salon s’ouvre sur la piscine ; à l’étage, une terrasse regarde la baie de Port-au-Prince.",
    atouts: ['Piscine', 'Terrasse avec vue sur la baie', 'Inverter', 'Citerne', 'Parking pour 2 voitures', 'Rue calme']
  },
  {
    id: 'villa-des-hauteurs', nom: 'Villa des Hauteurs',
    transaction: 'location', type: 'Villa', quartier: 'Kenscoff',
    chambres: 4, sallesDeBain: 3, surface: 230, prix: 2200,
    etiquette: 'Meublée',
    photos: ['bien-kenscoff.jpg', 'salon-2.jpg', 'terrasse.jpg', 'chambre-1.jpg', 'sdb-2.jpg'],
    texte: "Sur les hauteurs de Kenscoff, une villa louée entièrement meublée, où l’on dort sous une couverture toute l’année. Idéale pour une famille qui rentre au pays, pour un an ou pour de bon.",
    atouts: ['Entièrement meublée', 'Piscine', 'Cheminée', 'Panneaux solaires', 'Vue sur la montagne', 'Gardien']
  },
  {
    id: 'residence-belvedere', nom: 'Résidence Belvédère',
    transaction: 'vente', type: 'Villa', quartier: 'Pétion-Ville',
    chambres: 5, sallesDeBain: 4, surface: 320, terrain: 700, prix: 315000,
    etiquette: 'Prix réduit',
    photos: ['bien-petion-ville.jpg', 'salon-4.jpg', 'salle-a-manger.jpg', 'chambre-1.jpg', 'sdb-2.jpg'],
    texte: "Une villa contemporaine aux lignes blanches, pensée pour les grandes familles : cinq chambres, une piscine et un toit-terrasse pour les soirées. Son prix vient d’être revu à la baisse.",
    atouts: ['Piscine', 'Toit-terrasse', 'Génératrice et inverter', 'Citerne de 15 000 gallons', 'Parking pour 4 voitures', 'Gardien 24 h / 24']
  },
  {
    id: 'appartement-les-lauriers', nom: 'Appartement Les Lauriers',
    transaction: 'location', type: 'Appartement', quartier: 'Delmas',
    chambres: 1, sallesDeBain: 1, surface: 70, prix: 550,
    etiquette: 'Meilleur prix',
    photos: ['type-appartement.jpg', 'salon-3.jpg', 'chambre-2.jpg', 'sdb-1.jpg'],
    texte: "Un appartement d’une chambre, calme et bien tenu, au premier étage d’une petite résidence de Delmas. Parfait pour une personne seule ou un jeune couple.",
    atouts: ['Résidence gardée', 'Inverter', 'Eau courante', 'Proche des transports', 'Charges réduites', 'Libre le mois prochain']
  }
];


/* --------------------------------------------------------------------------
   3. TÉMOIGNAGES — ⚠️ Exemples : à remplacer par de vrais avis, avec
      l’accord des clients. Les initiales sont calculées à partir du nom.
   -------------------------------------------------------------------------- */
const TEMOIGNAGES = [
  {
    nom: 'Nadège & Ronald P.', role: 'Acheteurs · Tabarre', date: 'mars 2026',
    texte: "Nous vivions à Boston et nous avions peur d’acheter à distance. L’équipe a fait la visite en vidéo avec nous, deux fois, puis a tout vérifié chez le notaire. Quand nous sommes arrivés, les clés nous attendaient."
  },
  {
    nom: 'Jean-Marc D.', role: 'Locataire · Delmas', date: 'janvier 2026',
    texte: "J’avais un budget serré et peu de temps. On m’a montré trois maisons en un après-midi, toutes dans mon budget, sans frais cachés. J’ai signé le lendemain."
  },
  {
    nom: 'Sabine L.', role: 'Vendeuse · Pétion-Ville', date: 'octobre 2025',
    texte: "Ils ont pris le temps de connaître la maison de ma mère avant de la proposer. Les visiteurs arrivaient en sachant déjà ce qu’ils cherchaient. Vendue en sept semaines, au bon prix."
  }
];


/* --------------------------------------------------------------------------
   4. FAQ — ⚠️ Relisez chaque réponse : elles engagent l’agence
      (honoraires, délais, conditions de location).
   -------------------------------------------------------------------------- */
const FAQ = [
  {
    question: 'Combien coûtent vos services ?',
    reponse: "Pour un acheteur ou un locataire, la recherche et les visites sont gratuites. Nos honoraires sont dus seulement à la signature, et nous les annonçons par écrit dès le premier rendez-vous. Aucun frais caché."
  },
  {
    question: 'La visite guidée est-elle vraiment gratuite ?',
    reponse: "Oui, et sans engagement. Un agent vous accompagne, répond à vos questions et vous montre aussi le quartier : l’école, le marché, la route aux heures de pointe."
  },
  {
    question: 'Comment vérifiez-vous les papiers d’une maison ?',
    reponse: "Avant qu’un bien n’apparaisse sur le site, nous faisons vérifier par un notaire le titre de propriété, l’arpentage et l’absence de litige connu. Vous recevez une copie de ces documents avant toute avance d’argent."
  },
  {
    question: 'Je vis à l’étranger. Puis-je acheter sans venir en Haïti ?',
    reponse: "Oui, c’est le cas de beaucoup de nos clients. Nous faisons les visites en vidéo, préparons la procuration avec un notaire et vous tenons informé à chaque étape. Vous pouvez aussi venir pour la signature, si vous le préférez."
  },
  {
    question: 'Comment se passe une visite en vidéo ?',
    reponse: "Un agent se rend dans la maison et vous appelle en vidéo sur WhatsApp, à l’heure qui vous convient. Il ouvre les portes et les placards, fait couler l’eau, allume la lumière et vous montre la rue. Vous pouvez enregistrer l’appel pour le revoir en famille."
  },
  {
    question: 'Que faut-il pour louer une maison ?',
    reponse: "Une pièce d’identité, une preuve de revenus et le premier versement. Selon les propriétaires, le loyer se paie au mois, au trimestre ou à l’année, avec une caution. Nous négocions ces conditions pour vous et relisons le bail avant la signature."
  },
  {
    question: 'Combien de temps faut-il pour trouver ?',
    reponse: "Pour une location, souvent deux à quatre semaines. Pour un achat, comptez un à trois mois entre la première visite et la remise des clés, le temps de bien vérifier les papiers."
  }
];


/* ==========================================================================
   Le reste du fichier fait fonctionner le site. Pas besoin d’y toucher.
   ========================================================================== */

/* --------------------------------------------------------------------------
   5. Outils
   -------------------------------------------------------------------------- */
const $  = (sel, racine = document) => racine.querySelector(sel);
const $$ = (sel, racine = document) => Array.from(racine.querySelectorAll(sel));

const mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const DOSSIER_PHOTOS = 'ressources/images/';
const TRANSACTION = { vente: 'À vendre', location: 'À louer' };
const LIMITE_CARTES = 6;

/** 245000 → « 245 000 » avec une espace insécable. */
function grouper(valeur) {
  return Number(valeur).toLocaleString('fr-FR').replace(/[  \s]/g, ' ');
}

function prixTexte(bien) {
  const montant = `US$ ${grouper(bien.prix)}`;
  return bien.transaction === 'location' ? `${montant} / mois` : montant;
}

function prixHTML(bien) {
  const montant = `US$ ${grouper(bien.prix)}`;
  return bien.transaction === 'location' ? `${montant} <small>/ mois</small>` : montant;
}

function echapper(texte) {
  return String(texte)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function photo(fichier) {
  return fichier.includes('/') ? fichier : DOSSIER_PHOTOS + fichier;
}

/** Une légende lisible pour chaque photo, d’après le nom du fichier. */
function legende(fichier, bien) {
  const nom = fichier.split('/').pop();
  const pieces = [
    [/^(bien|type)-/, `${bien.nom}, vue de l’extérieur`],
    [/^salon/, 'Le salon'],
    [/^cuisine/, 'La cuisine'],
    [/^salle-a-manger/, 'La salle à manger'],
    [/^terrasse/, 'La terrasse'],
    [/^chambre/, 'Une chambre'],
    [/^sdb/, 'La salle de bain']
  ];
  const trouve = pieces.find(([motif]) => motif.test(nom));
  return trouve ? trouve[1] : bien.nom;
}

function uniques(liste) { return [...new Set(liste)]; }

const TYPES     = uniques(BIENS.map(b => b.type));
const QUARTIERS = uniques(BIENS.map(b => b.quartier)).sort((a, b) => a.localeCompare(b, 'fr'));

function trouverBien(id) { return BIENS.find(b => b.id === id); }

/** Date locale au format AAAA-MM-JJ (toISOString passerait en UTC). */
function dateISO(date) {
  const p = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

function options(select, liste, valeur = '') {
  select.innerHTML = liste
    .map(([v, texte]) => `<option value="${echapper(v)}">${echapper(texte)}</option>`)
    .join('');
  select.value = liste.some(([v]) => v === valeur) ? valeur : liste[0][0];
}

function optionsBudget(transaction, tous = 'Tous budgets') {
  const liste = [['', tous]];
  if (!transaction) return liste;
  const suffixe = transaction === 'location' ? ' / mois' : '';
  CONFIG.budgets[transaction].forEach(p => {
    liste.push([String(p), `Jusqu’à US$ ${grouper(p)}${suffixe}`]);
  });
  return liste;
}

function whatsappConfigure() { return /^\d{8,15}$/.test(CONFIG.whatsapp); }

function prevenirWhatsapp() {
  alert(
    "Le numéro WhatsApp de l’agence n’est pas encore renseigné.\n\n" +
    'Ouvrez ressources/js/main.js et remplacez CONFIG.whatsapp par le vrai ' +
    "numéro, en chiffres seulement et avec l’indicatif 509.\n" +
    'Exemple : 50937123456'
  );
}


/* --------------------------------------------------------------------------
   6. Coordonnées
   -------------------------------------------------------------------------- */
function remplirCoordonnees() {
  const tel = CONFIG.telephones[0] || '';
  const lienTel = numero => 'tel:' + numero.replace(/[^\d+]/g, '');

  $$('[data-tel-principal]').forEach(a => { a.href = lienTel(tel); });
  $$('[data-tel-texte]').forEach(s => { s.textContent = tel; });

  $$('[data-telephones-liste]').forEach(p => {
    p.innerHTML = CONFIG.telephones
      .map(n => `<a href="${lienTel(n)}">${echapper(n)}</a>`)
      .join(' · ');
  });

  $$('[data-email]').forEach(a => { a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; });
  $$('[data-adresse]').forEach(p => { p.textContent = CONFIG.adresse; });
  $$('[data-horaires]').forEach(p => { p.textContent = CONFIG.horaires; });
  $$('[data-annee]').forEach(s => { s.textContent = new Date().getFullYear(); });

  const bonjour = encodeURIComponent("Bonjour Homecoming ! J’ai une question :");
  $$('[data-whatsapp-lien]').forEach(a => {
    a.href = whatsappConfigure() ? `https://wa.me/${CONFIG.whatsapp}?text=${bonjour}` : '#';
    a.addEventListener('click', e => {
      if (!whatsappConfigure()) { e.preventDefault(); prevenirWhatsapp(); }
    });
  });

  const reseaux = $('#pied-reseaux');
  const liens = [
    [CONFIG.instagram, 'instagram', 'Instagram'],
    [CONFIG.facebook,  'facebook',  'Facebook']
  ].filter(([url]) => url);
  reseaux.innerHTML = liens.map(([url, icone, nom]) => `
    <li><a href="${echapper(url)}" target="_blank" rel="noopener" aria-label="Homecoming sur ${nom}">
      <svg class="icone" aria-hidden="true"><use href="#i-${icone}"/></svg>
    </a></li>`).join('');
  reseaux.hidden = liens.length === 0;
}


/* --------------------------------------------------------------------------
   7. La maison à la une et les chiffres
   -------------------------------------------------------------------------- */
function rendreVedette() {
  const b = trouverBien(CONFIG.vedette) || BIENS[0];
  if (!b) return;
  $('#vedette').innerHTML = `
    <img class="vedette__photo" src="${photo(b.photos[0])}" alt="">
    <div class="vedette__corps">
      <p class="vedette__etiquette">À la une · ${TRANSACTION[b.transaction]}</p>
      <p class="vedette__nom">${echapper(b.nom)}</p>
      <p class="vedette__lieu">${echapper(b.quartier)} · ${b.chambres} ch. · ${b.sallesDeBain} sdb · ${b.surface} m²</p>
      <div class="vedette__pied">
        <p class="vedette__prix">${prixHTML(b)}</p>
        <button class="rond" type="button" data-fiche="${b.id}" aria-label="Voir la fiche : ${echapper(b.nom)}">
          <svg class="icone" aria-hidden="true"><use href="#i-diagonale"/></svg>
        </button>
      </div>
    </div>`;
}

function rendreChiffres() {
  $('#chiffres').innerHTML = CONFIG.chiffres.map(c => `
    <div class="chiffre">
      <dt class="chiffre__libelle">${echapper(c.libelle)}</dt>
      <dd class="chiffre__valeur" data-cible="${c.valeur}" data-suffixe="${echapper(c.suffixe)}">${grouper(c.valeur)}${echapper(c.suffixe)}</dd>
    </div>`).join('');
}

function initCompteurs() {
  if (mouvementReduit || !('IntersectionObserver' in window)) return;
  const valeurs = $$('[data-cible]');
  valeurs.forEach(v => { v.textContent = '0' + v.dataset.suffixe; });

  const observateur = new IntersectionObserver(entrees => {
    entrees.forEach(e => {
      if (!e.isIntersecting) return;
      observateur.unobserve(e.target);
      const el = e.target;
      const cible = Number(el.dataset.cible);
      const debut = performance.now();
      const duree = 1600;
      const pas = maintenant => {
        const t = Math.min(1, (maintenant - debut) / duree);
        const adouci = 1 - Math.pow(1 - t, 3);
        el.textContent = grouper(Math.round(cible * adouci)) + el.dataset.suffixe;
        if (t < 1) requestAnimationFrame(pas);
      };
      requestAnimationFrame(pas);
    });
  }, { threshold: .6 });

  valeurs.forEach(v => observateur.observe(v));
}


/* --------------------------------------------------------------------------
   8. Les biens : filtres et cartes
   -------------------------------------------------------------------------- */
const filtres = { transaction: '', type: '', quartier: '', budget: '' };
let toutAfficher = false;

function faitsHTML(b, complet = false) {
  if (complet) {
    const faits = [
      ['lit', `${b.chambres} chambre${b.chambres > 1 ? 's' : ''}`],
      ['bain', `${b.sallesDeBain} salle${b.sallesDeBain > 1 ? 's' : ''} de bain`],
      ['surface', `${b.surface} m² habitables`]
    ];
    if (b.terrain) faits.push(['maison', `Terrain de ${grouper(b.terrain)} m²`]);
    return faits.map(([icone, texte]) =>
      `<li><svg class="icone" aria-hidden="true"><use href="#i-${icone}"/></svg>${texte}</li>`).join('');
  }
  return `
    <li><svg class="icone" aria-hidden="true"><use href="#i-lit"/></svg>${b.chambres}<span aria-hidden="true">&nbsp;ch.</span><span class="sr-only"> chambres</span></li>
    <li><svg class="icone" aria-hidden="true"><use href="#i-bain"/></svg>${b.sallesDeBain}<span aria-hidden="true">&nbsp;sdb</span><span class="sr-only"> salles de bain</span></li>
    <li><svg class="icone" aria-hidden="true"><use href="#i-surface"/></svg>${b.surface}&nbsp;m²</li>`;
}

function carteHTML(b, rang) {
  return `
    <li class="carte-bien" data-apparition style="--delai:${(rang % 3) * 90}ms">
      <article>
        <div class="carte-bien__media">
          <img src="${photo(b.photos[0])}" alt="${echapper(legende(b.photos[0], b))}" loading="lazy">
          ${b.etiquette ? `<span class="etiquette">${echapper(b.etiquette)}</span>` : ''}
          <span class="carte-bien__transaction">${TRANSACTION[b.transaction]}</span>
        </div>
        <div class="carte-bien__corps">
          <p class="carte-bien__lieu"><svg class="icone" aria-hidden="true"><use href="#i-lieu"/></svg>${echapper(b.quartier)}</p>
          <h3 class="carte-bien__nom">
            <button class="carte-bien__ouvrir" type="button" data-fiche="${b.id}">${echapper(b.nom)}</button>
          </h3>
          <ul class="faits">${faitsHTML(b)}</ul>
          <div class="carte-bien__pied">
            <p class="prix">${prixHTML(b)}</p>
            <button class="bouton bouton--contour bouton--petit" type="button" data-visite="${b.id}">
              Visiter<span class="sr-only"> ${echapper(b.nom)}</span>
            </button>
          </div>
        </div>
      </article>
    </li>`;
}

function correspond(b, f = filtres) {
  return (!f.transaction || b.transaction === f.transaction)
      && (!f.type        || b.type === f.type)
      && (!f.quartier    || b.quartier === f.quartier)
      && (!f.budget      || b.prix <= Number(f.budget));
}

function rendreBiens() {
  const liste = BIENS.filter(b => correspond(b));
  const filtreActif = Object.values(filtres).some(Boolean);
  const visibles = (toutAfficher || filtreActif) ? liste : liste.slice(0, LIMITE_CARTES);

  const grille = $('#grille-biens');
  grille.innerHTML = visibles.map(carteHTML).join('');
  $$('[data-apparition]', grille).forEach(observerApparition);

  $('#filtres-compte').textContent =
    liste.length === 0 ? 'Aucun bien' : `${liste.length} bien${liste.length > 1 ? 's' : ''}`;
  $('#biens-vide').hidden = liste.length > 0;
  $('#filtres-effacer').hidden = !filtreActif;

  const plus = $('#biens-plus');
  plus.hidden = visibles.length === liste.length;
  plus.textContent = `Voir les ${liste.length} biens`;

  ['type', 'quartier', 'budget'].forEach(cle => {
    $('#filtre-' + cle).classList.toggle('est-actif', Boolean(filtres[cle]));
  });
}

/** Remet l’interface des filtres en accord avec l’objet `filtres`. */
function synchroniserFiltres() {
  $$('input[name="filtre-transaction"]').forEach(r => { r.checked = r.value === filtres.transaction; });
  options($('#filtre-type'), [['', 'Tous les types'], ...TYPES.map(t => [t, t])], filtres.type);
  options($('#filtre-quartier'), [['', 'Tous les quartiers'], ...QUARTIERS.map(q => [q, q])], filtres.quartier);

  const budget = $('#filtre-budget');
  options(budget, optionsBudget(filtres.transaction), filtres.budget);
  budget.disabled = !filtres.transaction;
  filtres.budget = budget.value;
}

function appliquerFiltres(nouveaux, defiler = false) {
  Object.assign(filtres, { transaction: '', type: '', quartier: '', budget: '' }, nouveaux);
  synchroniserFiltres();
  rendreBiens();
  if (defiler) $('#biens').scrollIntoView({ behavior: mouvementReduit ? 'auto' : 'smooth' });
}

function initFiltres() {
  synchroniserFiltres();
  rendreBiens();

  $$('input[name="filtre-transaction"]').forEach(r => r.addEventListener('change', () => {
    filtres.transaction = r.value;
    filtres.budget = '';
    synchroniserFiltres();
    rendreBiens();
  }));

  ['type', 'quartier', 'budget'].forEach(cle => {
    $('#filtre-' + cle).addEventListener('change', e => {
      filtres[cle] = e.target.value;
      rendreBiens();
    });
  });

  $('#filtres-effacer').addEventListener('click', () => {
    appliquerFiltres({});
    $('input[name="filtre-transaction"]').focus();
  });

  $('#biens-plus').addEventListener('click', () => {
    toutAfficher = true;
    rendreBiens();
    const suivant = $$('.carte-bien__ouvrir')[LIMITE_CARTES];
    if (suivant) suivant.focus();
  });

  // Les tuiles « Par où commencer » et les liens du pied de page.
  $$('[data-tuile]').forEach(tuile => {
    const critere = { transaction: tuile.dataset.transaction, type: tuile.dataset.type };
    const n = BIENS.filter(b => correspond(b, { quartier: '', budget: '', ...critere })).length;
    $('[data-compte]', tuile).textContent = `${n} bien${n > 1 ? 's' : ''}`;
    tuile.addEventListener('click', () => appliquerFiltres(critere, true));
  });

  $$('[data-raccourci]').forEach(lien => lien.addEventListener('click', () => {
    appliquerFiltres({ transaction: lien.dataset.transaction || '', type: lien.dataset.type || '' });
  }));
}


/* --------------------------------------------------------------------------
   9. Recherche de l’accueil
   -------------------------------------------------------------------------- */
function initRecherche() {
  const form = $('#recherche');
  const quartier = $('#recherche-quartier');
  const budget = $('#recherche-budget');
  const transaction = () => $('input[name="recherche-transaction"]:checked', form).value;

  options(quartier, [['', 'Tous'], ...QUARTIERS.map(q => [q, q])]);
  options(budget, optionsBudget(transaction(), 'Tous'));

  $$('input[name="recherche-transaction"]', form).forEach(r => r.addEventListener('change', () => {
    options(budget, optionsBudget(transaction(), 'Tous'));
  }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    toutAfficher = false;
    appliquerFiltres({ transaction: transaction(), quartier: quartier.value, budget: budget.value }, true);
  });
}


/* --------------------------------------------------------------------------
   10. Fenêtres (fiche, visite)
   -------------------------------------------------------------------------- */
const declencheurs = new WeakMap();

function ouvrirDialog(dialog, declencheur) {
  declencheurs.set(dialog, declencheur || document.activeElement);
  dialog.classList.remove('se-ferme');
  if (!dialog.open) dialog.showModal();
}

/** Ferme avec une courte animation, puis rend le focus au bouton d’origine. */
function fermerDialog(dialog, ensuite) {
  if (!dialog.open || dialog.classList.contains('se-ferme')) return;
  const finir = () => {
    dialog.classList.remove('se-ferme');
    if (dialog.open) dialog.close();
    const origine = declencheurs.get(dialog);
    if (ensuite) ensuite(origine);
    else if (origine && origine.isConnected) origine.focus({ preventScroll: true });
  };
  if (mouvementReduit) { finir(); return; }
  dialog.classList.add('se-ferme');
  setTimeout(finir, 240);
}

function initDialogs() {
  $$('dialog').forEach(dialog => {
    dialog.addEventListener('cancel', e => { e.preventDefault(); fermerDialog(dialog); });
    // Un clic sur le fond (en dehors du contenu) ferme la fenêtre.
    dialog.addEventListener('click', e => { if (e.target === dialog) fermerDialog(dialog); });
  });
}

/* ---- Fiche d’un bien ---------------------------------------------------- */
let bienOuvert = null;

function ouvrirFiche(id, declencheur) {
  const b = trouverBien(id);
  if (!b) return;
  bienOuvert = b;

  $('#fiche-surtitre').textContent = `${TRANSACTION[b.transaction]} · ${b.quartier}`;
  $('#fiche-nom').textContent = b.nom;
  $('#fiche-prix').innerHTML = prixHTML(b);
  $('#fiche-faits').innerHTML = faitsHTML(b, true);
  $('#fiche-texte').textContent = b.texte || '';
  $('#fiche-atouts').innerHTML = (b.atouts || []).map(a =>
    `<li><svg class="icone" aria-hidden="true"><use href="#i-coche"/></svg>${echapper(a)}</li>`).join('');
  $('#fiche-atouts').previousElementSibling.hidden = !(b.atouts && b.atouts.length);

  const piste = $('#carrousel-piste');
  piste.innerHTML = b.photos.map((f, i) =>
    `<img src="${photo(f)}" alt="${echapper(legende(f, b))}" ${i ? 'loading="lazy"' : ''}>`).join('');
  piste.scrollTo({ left: 0, behavior: 'instant' });
  majCarrousel();

  ouvrirDialog($('#fiche'), declencheur);
  $('.fiche__infos').scrollTop = 0;
  $('#fiche .fiche__contenu').scrollTop = 0;
}

function majCarrousel() {
  const piste = $('#carrousel-piste');
  const n = piste.children.length;
  const i = Math.round(piste.scrollLeft / Math.max(1, piste.clientWidth));
  $('#carrousel-compte').textContent = `${Math.min(i + 1, n)} / ${n}`;

  const prec = $('[data-carrousel="-1"]');
  const suiv = $('[data-carrousel="1"]');
  const focusPerdu = (prec === document.activeElement && i === 0) ||
                     (suiv === document.activeElement && i >= n - 1);
  prec.disabled = i <= 0;
  suiv.disabled = i >= n - 1;
  if (focusPerdu) piste.focus({ preventScroll: true });
}

function initCarrousel() {
  const piste = $('#carrousel-piste');
  const defiler = sens => piste.scrollBy({ left: sens * piste.clientWidth, behavior: mouvementReduit ? 'instant' : 'smooth' });

  $$('[data-carrousel]').forEach(b => b.addEventListener('click', () => defiler(Number(b.dataset.carrousel))));

  let attente = null;
  piste.addEventListener('scroll', () => {
    cancelAnimationFrame(attente);
    attente = requestAnimationFrame(majCarrousel);
  }, { passive: true });

  piste.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); defiler(1); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); defiler(-1); }
  });

  // De la fiche vers la réservation, en gardant le bouton d’origine
  // (la carte) comme point de retour du focus.
  $('#fiche-visite').addEventListener('click', () => {
    const id = bienOuvert && bienOuvert.id;
    fermerDialog($('#fiche'), origine => ouvrirVisite(id, origine));
  });
}

/* ---- Réserver une visite ------------------------------------------------ */
function initVisite() {
  const select = $('#visite-bien');
  const groupes = Object.entries(TRANSACTION).map(([cle, titre]) => {
    const biens = BIENS.filter(b => b.transaction === cle);
    if (!biens.length) return '';
    return `<optgroup label="${titre}">${biens.map(b =>
      `<option value="${b.id}">${echapper(b.nom)} — ${echapper(b.quartier)}</option>`).join('')}</optgroup>`;
  }).join('');
  select.innerHTML = `<option value="">Je ne sais pas encore, conseillez-moi</option>${groupes}`;
  select.addEventListener('change', majApercu);

  const demain = new Date();
  demain.setDate(demain.getDate() + 1);
  const date = $('#visite-date');
  date.min = dateISO(demain);
  date.defaultValue = dateISO(demain);   // survit à form.reset()

  const form = $('#form-visite');
  form.addEventListener('reinitialise', majApercu);
  initFormulaire(form, messageVisite);
}

function ouvrirVisite(id, declencheur) {
  const form = $('#form-visite');
  $('#visite-bien').value = trouverBien(id) ? id : '';
  majApercu();
  $$('[data-champ]', form).forEach(effacerErreur);
  const etat = $('.formulaire__etat', form);
  etat.textContent = '';
  etat.className = 'formulaire__etat';

  ouvrirDialog($('#visite'), declencheur);
  form.scrollTop = 0;
  $('#visite-bien').focus();
}

function majApercu() {
  const b = trouverBien($('#visite-bien').value);
  const apercu = $('#visite-apercu');
  apercu.hidden = !b;
  if (!b) return;
  apercu.innerHTML = `
    <img src="${photo(b.photos[0])}" alt="">
    <div>
      <p class="apercu__nom">${echapper(b.nom)}</p>
      <p class="apercu__detail">${echapper(b.quartier)} · ${b.chambres} ch. · ${prixTexte(b)}</p>
    </div>`;
}


/* --------------------------------------------------------------------------
   11. Formulaires : vérification, message, envoi
   -------------------------------------------------------------------------- */
const valeur = (sel, racine = document) => { const el = $(sel, racine); return el ? el.value.trim() : ''; };
const coche  = (nom, racine = document) => { const el = $(`input[name="${nom}"]:checked`, racine); return el ? el.value : ''; };
const coches = (nom, racine = document) => $$(`input[name="${nom}"]:checked`, racine).map(el => el.value);

function marquerErreur(champ, message) {
  champ.dataset.invalide = 'true';
  const p = $('.champ__erreur', champ);
  if (p) p.textContent = message;
  const entree = $('input, select, textarea', champ);
  if (entree) entree.setAttribute('aria-invalid', 'true');
}

function effacerErreur(champ) {
  delete champ.dataset.invalide;
  const p = $('.champ__erreur', champ);
  if (p) p.textContent = '';
  const entree = $('input, select, textarea', champ);
  if (entree) entree.removeAttribute('aria-invalid');
}

/** Renvoie le premier champ invalide (ou null) et affiche les messages. */
function verifier(form) {
  let premier = null;

  $$('[data-champ]', form).filter(c => !c.hidden).forEach(champ => {
    const entree = $('input:not([type="radio"]):not([type="checkbox"]), select, textarea', champ);
    if (!entree) return;

    const v = entree.value.trim();
    let message = '';

    if (entree.required && !v) {
      message = entree.tagName === 'SELECT' ? 'Choisissez une option.' : 'Ce champ est nécessaire.';
    } else if (entree.type === 'tel' && v && v.replace(/\D/g, '').length < 8) {
      message = 'Indiquez un numéro où vous joindre.';
    } else if (entree.type === 'email' && v && !entree.checkValidity()) {
      message = 'Cette adresse e-mail semble incomplète.';
    } else if (entree.type === 'date' && v && entree.min && v < entree.min) {
      message = 'Choisissez une date à partir de demain.';
    }

    if (message) {
      marquerErreur(champ, message);
      if (!premier) premier = entree;
    } else {
      effacerErreur(champ);
    }
  });

  return premier;
}

function initFormulaire(form, composer) {
  const etat = $('.formulaire__etat', form);

  // Une erreur disparaît dès que le champ est corrigé.
  form.addEventListener('input', e => {
    const champ = e.target.closest('[data-champ]');
    if (champ && champ.dataset.invalide) effacerErreur(champ);
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const bouton = e.submitter;
    const canal = bouton ? bouton.value : 'whatsapp';
    etat.className = 'formulaire__etat';

    const invalide = verifier(form);
    if (invalide) {
      etat.textContent = 'Il manque une ou deux informations. Vérifiez les champs signalés.';
      etat.classList.add('est-erreur');
      invalide.focus();
      return;
    }

    const { sujet, message, contact } = composer();
    envoyer({ form, etat, bouton, canal, sujet, message, contact });
  });
}

function envoyer({ form, etat, bouton, canal, sujet, message, contact }) {
  if (canal === 'whatsapp') {
    if (!whatsappConfigure()) {
      etat.textContent = "Le numéro WhatsApp de l’agence n’est pas encore configuré.";
      etat.classList.add('est-erreur');
      prevenirWhatsapp();
      return;
    }
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    etat.textContent = "Votre message est prêt dans WhatsApp : il ne reste qu’à appuyer sur « Envoyer ».";
    etat.classList.add('est-succes');
    return;
  }

  // Par e-mail, sans compte : la messagerie du visiteur s’ouvre.
  if (!CONFIG.formspree) {
    const corps = message.replace(/\n/g, '\r\n');
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
    etat.textContent = "Votre messagerie s’ouvre avec la demande déjà rédigée. Il ne reste qu’à l’envoyer.";
    etat.classList.add('est-succes');
    return;
  }

  // Par e-mail, avec Formspree : la demande arrive directement à l’agence.
  if (bouton) bouton.disabled = true;
  etat.textContent = 'Envoi en cours…';
  fetch(`https://formspree.io/f/${CONFIG.formspree}`, {
    method: 'POST',
    headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ _subject: sujet, message, ...contact })
  })
    .then(r => { if (!r.ok) throw new Error(r.status); })
    .then(() => {
      etat.textContent = 'Merci ! Votre demande est bien arrivée. Nous vous répondons sous 24 h.';
      etat.classList.add('est-succes');
      form.reset();
      form.dispatchEvent(new Event('reinitialise'));
    })
    .catch(() => {
      etat.textContent = "L’envoi n’a pas abouti. Réessayez dans un instant, ou envoyez votre demande par WhatsApp.";
      etat.classList.add('est-erreur');
    })
    .finally(() => { if (bouton) bouton.disabled = false; });
}

/** « jeudi 15 octobre » — la date lue comme on la dirait. */
function dateEnLettres(iso) {
  const d = new Date(iso + 'T00:00:00');
  return isNaN(d) ? iso : d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
}

function messageVisite() {
  const form = $('#form-visite');
  const b = trouverBien($('#visite-bien').value);
  const nom = valeur('#visite-nom');
  const contact = { nom, telephone: valeur('#visite-tel'), email: valeur('#visite-email') };

  const lignes = [
    'Bonjour Homecoming ! Je souhaite réserver une visite guidée.',
    '',
    b ? `Maison : ${b.nom} (${b.quartier}) — ${prixTexte(b)}`
      : "Maison : je ne sais pas encore, j’aimerais vos conseils",
    `Visite : ${coche('visite-mode', form)}`,
    `Date souhaitée : ${dateEnLettres(valeur('#visite-date'))}, ${coche('visite-creneau', form)}`,
    `Nombre de personnes : ${valeur('#visite-personnes')}`,
    '',
    `Nom : ${nom}`,
    `Téléphone : ${contact.telephone}`
  ];
  if (contact.email) lignes.push(`E-mail : ${contact.email}`);
  if (valeur('#visite-note')) lignes.push('', `Note : ${valeur('#visite-note')}`);

  return {
    sujet: b ? `Demande de visite — ${b.nom}` : 'Demande de visite — conseil',
    message: lignes.join('\n').replace(/ /g, ' '),
    contact
  };
}

/* ---- Maison idéale ------------------------------------------------------ */
function tranchesBudget(transaction) {
  const p = CONFIG.budgets[transaction];
  const s = transaction === 'location' ? ' / mois' : '';
  const t = [`Moins de US$ ${grouper(p[0])}${s}`];
  for (let i = 0; i < p.length - 1; i++) t.push(`US$ ${grouper(p[i])} – ${grouper(p[i + 1])}${s}`);
  t.push(`Plus de US$ ${grouper(p[p.length - 1])}${s}`);
  t.push('Je ne sais pas encore');
  return [['', 'Choisissez une fourchette'], ...t.map(x => [x, x])];
}

function initIdeale() {
  const form = $('#form-ideale');
  const budget = $('#mi-budget');
  const projet = () => coche('mi-projet', form);

  $('#mi-quartiers').innerHTML = [...QUARTIERS, 'Ouvert à toutes les propositions'].map(q => `
    <label class="puce puce--case"><input type="checkbox" name="mi-quartiers" value="${echapper(q)}"><span>${echapper(q)}</span></label>`).join('');

  const majBudget = () => options(budget, tranchesBudget(projet()));
  majBudget();
  $$('input[name="mi-projet"]', form).forEach(r => r.addEventListener('change', majBudget));

  const ville = $('#mi-ville-champ');
  const majResidence = () => { ville.hidden = coche('mi-residence', form) !== "À l’étranger"; };
  $$('input[name="mi-residence"]', form).forEach(r => r.addEventListener('change', majResidence));

  form.addEventListener('reinitialise', () => { majBudget(); majResidence(); });

  initFormulaire(form, messageIdeale);
}

function messageIdeale() {
  const form = $('#form-ideale');
  const nom = valeur('#mi-nom');
  const contact = { nom, telephone: valeur('#mi-tel'), email: valeur('#mi-email') };
  const quartiers = coches('mi-quartiers', form);
  const essentiels = coches('mi-essentiels', form);
  const residence = coche('mi-residence', form);
  const ville = valeur('#mi-ville');

  const lignes = [
    'Bonjour Homecoming ! Voici la maison que je recherche.',
    '',
    `Projet : ${coche('mi-projet', form) === 'location' ? 'louer' : 'acheter'}`,
    `Type : ${coche('mi-type', form)}`,
    `Quartiers : ${quartiers.length ? quartiers.join(', ') : 'ouvert à toutes les propositions'}`,
    `Budget : ${valeur('#mi-budget')}`
  ];
  if (coche('mi-chambres', form)) lignes.push(`Chambres : ${coche('mi-chambres', form)}`);
  if (coche('mi-sdb', form))      lignes.push(`Salles de bain : ${coche('mi-sdb', form)}`);
  if (essentiels.length)          lignes.push(`Indispensable : ${essentiels.join(', ')}`);
  lignes.push(`Emménagement : ${valeur('#mi-quand')}`);

  if (valeur('#mi-recit')) lignes.push('', 'Ma maison idéale :', valeur('#mi-recit'));

  lignes.push('', `Nom : ${nom}`, `Téléphone : ${contact.telephone}`);
  if (contact.email) lignes.push(`E-mail : ${contact.email}`);
  lignes.push(`J’habite : ${residence === "À l’étranger" ? "à l’étranger" : 'en Haïti'}${residence === "À l’étranger" && ville ? ` (${ville})` : ''}`);

  return {
    sujet: `Ma maison idéale — ${nom}`,
    message: lignes.join('\n').replace(/ /g, ' '),
    contact
  };
}


/* --------------------------------------------------------------------------
   12. Témoignages et FAQ
   -------------------------------------------------------------------------- */
function initiales(nom) {
  return nom.split(/\s+/).filter(m => /^\p{L}/u.test(m)).slice(0, 2).map(m => m[0].toUpperCase()).join('');
}

function rendreTemoignages() {
  $('#grille-temoignages').innerHTML = TEMOIGNAGES.map(t => `
    <li data-apparition>
      <figure class="temoignage">
        <span class="temoignage__guillemet" aria-hidden="true">“</span>
        <blockquote><p>${echapper(t.texte)}</p></blockquote>
        <figcaption>
          <span class="avatar" aria-hidden="true">${initiales(t.nom)}</span>
          <span>
            <span class="temoignage__nom">${echapper(t.nom)}</span>
            <span class="temoignage__role">${echapper(t.role)} · ${echapper(t.date)}</span>
          </span>
        </figcaption>
      </figure>
    </li>`).join('');
}

function rendreFaq() {
  $('#liste-faq').innerHTML = FAQ.map(q => `
    <details class="question" name="faq">
      <summary>${echapper(q.question)}<span class="question__signe" aria-hidden="true"></span></summary>
      <div class="question__reponse"><p>${echapper(q.reponse)}</p></div>
    </details>`).join('');
}


/* --------------------------------------------------------------------------
   13. En-tête, menu mobile, bouton flottant
   -------------------------------------------------------------------------- */
function initEntete() {
  const entete = $('#entete');
  const flottant = $('#flottant');
  const cadre = $('.hero__cadre');
  const hauteur = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--entete-h'), 10) || 72;

  // L’en-tête devient opaque dès que la page défile : sans cela, la photo
  // et le grand titre passeraient derrière le logo.
  const majEntete = () => entete.classList.toggle('est-pose', window.scrollY > 4);
  window.addEventListener('scroll', majEntete, { passive: true });
  majEntete();

  // Le bouton flottant n’apparaît qu’une fois la photo d’accueil dépassée.
  new IntersectionObserver(([entree]) => {
    const hors = !entree.isIntersecting;
    flottant.classList.toggle('est-visible', hors);
    flottant.tabIndex = hors ? 0 : -1;
    flottant.setAttribute('aria-hidden', String(!hors));
  }, { rootMargin: `-${hauteur}px 0px 0px 0px` }).observe(cadre);

  // Lien de navigation actif selon la section visible.
  const liens = new Map($$('.nav__lien').map(a => [a.getAttribute('href').slice(1), a]));
  const observateur = new IntersectionObserver(entrees => {
    entrees.forEach(e => {
      if (!e.isIntersecting) return;
      liens.forEach(l => l.removeAttribute('aria-current'));
      const lien = liens.get(e.target.id);
      if (lien) lien.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => observateur.observe(s));
}

let basculerMenu = () => {};

function initMenuMobile() {
  const burger = $('#burger');
  const voile = $('#voile');
  let ouvert = false;

  basculerMenu = etat => {
    if (etat === ouvert) return;
    ouvert = etat;
    burger.setAttribute('aria-expanded', String(ouvert));
    burger.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
    document.body.classList.toggle('est-bloque', ouvert);
    document.body.classList.toggle('menu-ouvert', ouvert);

    if (ouvert) {
      voile.hidden = false;
      requestAnimationFrame(() => voile.classList.add('est-ouvert'));
    } else {
      voile.classList.remove('est-ouvert');
      setTimeout(() => { if (!ouvert) voile.hidden = true; }, mouvementReduit ? 0 : 350);
    }
  };

  burger.addEventListener('click', () => basculerMenu(!ouvert));
  $$('a', voile).forEach(a => a.addEventListener('click', () => basculerMenu(false)));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && ouvert) { basculerMenu(false); burger.focus(); }
  });

  // Le menu n’a plus de sens au-delà de la largeur tablette.
  window.matchMedia('(min-width: 1024px)').addEventListener('change', m => { if (m.matches) basculerMenu(false); });
}


/* --------------------------------------------------------------------------
   14. Actions déclenchées n’importe où dans la page
   -------------------------------------------------------------------------- */
function initActions() {
  document.addEventListener('click', e => {
    const fiche = e.target.closest('[data-fiche]');
    if (fiche) { ouvrirFiche(fiche.dataset.fiche, fiche); return; }

    const visite = e.target.closest('[data-visite]');
    if (visite) {
      basculerMenu(false);
      ouvrirVisite(visite.dataset.visite, visite);
      return;
    }

    const fermer = e.target.closest('[data-fermer]');
    if (fermer) fermerDialog(fermer.closest('dialog'));
  });
}


/* --------------------------------------------------------------------------
   15. Mouvement : titres mot à mot, apparitions, phrase qui s’éclaire,
       photo en parallaxe
   -------------------------------------------------------------------------- */

/* Chaque mot est enveloppé dans <span class="mot"><span>…</span></span> ;
   le CSS le fait monter quand le titre reçoit .est-vu. Le titre garde son
   texte entier en aria-label pour que les lecteurs d’écran lisent une
   phrase, pas une suite de morceaux. */
function decouperMots() {
  $$('[data-mots]').forEach(titre => {
    titre.setAttribute('aria-label', titre.textContent.replace(/\s+/g, ' ').trim());
    let rang = 0;

    const traiter = noeud => {
      Array.from(noeud.childNodes).forEach(enfant => {
        if (enfant.nodeType === Node.TEXT_NODE) {
          const fragment = document.createDocumentFragment();
          enfant.textContent.split(/(\s+)/).forEach(morceau => {
            if (!morceau) return;
            if (/^\s+$/.test(morceau)) { fragment.append(' '); return; }
            const mot = document.createElement('span');
            mot.className = 'mot';
            mot.setAttribute('aria-hidden', 'true');
            const interieur = document.createElement('span');
            interieur.textContent = morceau;
            interieur.style.setProperty('--i', rang++);
            mot.append(interieur);
            fragment.append(mot);
          });
          enfant.replaceWith(fragment);
        } else if (enfant.nodeType === Node.ELEMENT_NODE && enfant.tagName !== 'BR') {
          traiter(enfant);
        }
      });
    };

    traiter(titre);
  });
}

let observateurApparition = null;

/** Avant initApparitions(), rien à faire : elle reprend tous les éléments. */
function observerApparition(el) {
  if (observateurApparition) observateurApparition.observe(el);
}

function initApparitions() {
  if (!('IntersectionObserver' in window)) {
    $$('[data-mots], [data-apparition]').forEach(el => el.classList.add('est-vu'));
    return;
  }

  observateurApparition = new IntersectionObserver(entrees => {
    entrees.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('est-vu');
      observateurApparition.unobserve(e.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });

  // Léger décalage entre voisins d’une même grille.
  $$('[data-apparition]').forEach(el => {
    if (!el.style.getPropertyValue('--delai')) {
      const voisins = Array.from(el.parentElement.children).filter(v => v.hasAttribute('data-apparition'));
      el.style.setProperty('--delai', `${(voisins.indexOf(el) % 4) * 90}ms`);
    }
  });

  $$('[data-mots], [data-apparition]').forEach(el => observateurApparition.observe(el));
}

/* La grande phrase de « Notre promesse » s’éclaire mot à mot au défilement. */
let phraseEclairee = null;

function preparerEclairage() {
  const el = $('[data-eclaire]');
  if (!el || mouvementReduit) return;
  const mots = el.textContent.trim().split(/\s+/);
  el.innerHTML = mots.map(m => `<span class="mot-eclaire">${echapper(m)}</span>`).join(' ');
  phraseEclairee = { el, mots: $$('.mot-eclaire', el), allumes: -1 };
}

function majEclairage() {
  if (!phraseEclairee) return;
  const { el, mots } = phraseEclairee;
  const r = el.getBoundingClientRect();
  const h = window.innerHeight;
  const progres = Math.min(1, Math.max(0, (h * .85 - r.top) / (r.height + h * .35)));
  const n = Math.round(progres * mots.length);
  if (n === phraseEclairee.allumes) return;
  phraseEclairee.allumes = n;
  mots.forEach((m, i) => m.classList.toggle('est-allume', i < n));
}

function majParallaxe() {
  $$('[data-parallaxe]').forEach(img => {
    const r = img.parentElement.getBoundingClientRect();
    const h = window.innerHeight;
    if (r.bottom < 0 || r.top > h) return;
    const progres = (r.top + r.height / 2 - h / 2) / (h + r.height);
    img.style.transform = `translate3d(0, ${(progres * r.height * .2).toFixed(1)}px, 0)`;
  });
}

function initDefilement() {
  preparerEclairage();
  if (mouvementReduit) return;

  let attente = false;
  const maj = () => {
    attente = false;
    majEclairage();
    majParallaxe();
  };
  const demander = () => {
    if (attente) return;
    attente = true;
    requestAnimationFrame(maj);
  };
  window.addEventListener('scroll', demander, { passive: true });
  window.addEventListener('resize', demander);
  maj();
}


/* --------------------------------------------------------------------------
   16. Démarrage
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  remplirCoordonnees();
  rendreVedette();
  rendreChiffres();
  rendreTemoignages();
  rendreFaq();

  initFiltres();
  initRecherche();
  initDialogs();
  initCarrousel();
  initVisite();
  initIdeale();
  initActions();
  initEntete();
  initMenuMobile();

  decouperMots();
  initApparitions();
  initCompteurs();
  initDefilement();
});
