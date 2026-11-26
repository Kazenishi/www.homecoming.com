# Homecoming — site vitrine

Site d'une page pour **Homecoming**, agence qui vend et loue des maisons en
Haïti à des prix justes. HTML, CSS et JavaScript uniquement : pas de build,
pas de dépendance, pas de compte à créer. Ouvrez `index.html` et le site
fonctionne.

Le site doit donner envie de **venir voir sa future maison**. Tout mène à deux
gestes : **réserver une visite guidée** d'une maison précise, ou **décrire la
maison que l'on cherche**. Le ton s'inspire de
[realtypro](https://realtypro-new-for-realtors.framer.website) (mise en page
aérée, grandes photos arrondies, boutons en pilule), en plus chaleureux : fond
lin, vert encre, terre cuite, titres à empattements (*Instrument Serif*) et
texte en *DM Sans*.

```
Homecoming/
├── index.html
├── README.md
└── ressources/
    ├── css/style.css       ← couleurs et polices en haut, dans :root
    ├── js/main.js          ← tout ce qui se modifie est ici, en haut du fichier
    └── images/
```

---

## ⚠️ À FAIRE AVANT DE METTRE EN LIGNE

Le site est complet, mais il contient encore des **informations d'exemple**.
Tant que les points ci-dessous ne sont pas réglés, ne le donnez pas à des
clients.

### 1. Le numéro WhatsApp — indispensable

Sans lui, le bouton « WhatsApp » des deux formulaires ne mène nulle part (il
affiche un message d'avertissement au lieu d'ouvrir une conversation). Le lien
« Poser une question » et « Écrire sur WhatsApp » du pied de page en dépendent
aussi.

Ouvrez `ressources/js/main.js`, tout en haut :

```js
whatsapp: '509XXXXXXXX',   // ← remplacez
```

Chiffres uniquement, indicatif pays compris, **sans le `+` et sans espaces**.
Haïti = `509`. Le numéro +509 3712 3456 s'écrit donc `50937123456`.

### 2. L'e-mail — et Formspree, si vous le souhaitez

Chaque formulaire propose deux boutons d'envoi : **WhatsApp** et **E-mail**.
Pour l'e-mail, deux façons de faire :

| | Comment ça marche | Ce qu'il faut |
|---|---|---|
| **Sans compte** (réglage actuel) | La messagerie du visiteur s'ouvre avec la demande déjà rédigée, adressée à `CONFIG.email`. Il appuie lui-même sur « Envoyer ». | Remplacer `email: 'bonjour@homecoming.ht'` par la vraie adresse. |
| **Avec Formspree** (recommandé) | La demande arrive directement dans votre boîte, sans que le visiteur quitte le site. Il voit « Merci ! Votre demande est bien arrivée. » | Un compte gratuit Formspree (50 demandes par mois). |

Pour Formspree :

1. Créez un compte sur [formspree.io](https://formspree.io) avec l'adresse qui
   doit recevoir les demandes.
2. Cliquez sur **New Form**, donnez-lui un nom (« Site Homecoming »).
3. Formspree affiche une adresse du type `https://formspree.io/f/xyzabcde`.
   Copiez seulement la fin : `xyzabcde`.
4. Dans `main.js` : `formspree: 'xyzabcde',`
5. Une fois le site en ligne, envoyez-vous une demande d'essai. La première fois,
   Formspree demande de confirmer l'adresse par e-mail.

Le visiteur peut laisser son e-mail (facultatif) : Formspree l'utilise comme
adresse de réponse, vous n'avez qu'à cliquer sur « Répondre ».

### 3. Les coordonnées

Toujours dans le bloc `CONFIG` de `main.js` :

| Clé | Ce que c'est |
|---|---|
| `telephones` | Un ou plusieurs numéros : `['+509 2818 0056', '+509 2818 0058']`. Le premier s'affiche dans l'en-tête ; tous sont cliquables sur téléphone. ⚠️ exemple |
| `email` | Adresse qui reçoit les demandes « par e-mail ». ⚠️ exemple |
| `adresse` | Adresse de l'agence, dans le pied de page. ⚠️ exemple |
| `horaires` | Une phrase, dans le pied de page : `'Du lundi au samedi, de 8 h à 17 h'`. ⚠️ exemple |
| `instagram`, `facebook` | Liens complets. Vide `''` = icône masquée. |
| `vedette` | L'`id` exact de la maison mise en avant sur la grande photo d'accueil. |
| `chiffres` | Les quatre chiffres de « Notre promesse » (350+ familles…). ⚠️ exemples : à remplacer par les vrais, ou à retirer. |
| `budgets` | Les paliers de budget, en dollars US, pour la vente et pour la location (par mois). Ils alimentent la recherche, les filtres et le formulaire « maison idéale ». |

### 4. Les vraies maisons

Le tableau `BIENS`, juste après `CONFIG`, contient **dix maisons d'exemple**
(Thomassin, Delmas, Tabarre, Pétion-Ville, Laboule, Croix-des-Bouquets,
Pèlerin, Kenscoff). Remplacez-les par les vraies.

```js
{
  id: 'maison-des-palmiers', nom: 'Maison des Palmiers',
  transaction: 'vente', type: 'Maison', quartier: 'Tabarre',
  chambres: 3, sallesDeBain: 2, surface: 165, terrain: 400, prix: 129000,
  etiquette: 'Prête à emménager',
  photos: ['bien-palmiers.jpg', 'salon-palmiers.jpg', 'cuisine-palmiers.jpg'],
  texte: "Une maison de plain-pied à Tabarre, avec sa galerie…",
  atouts: ['Galerie couverte', 'Jardin', 'Citerne', 'Panneaux solaires']
},
```

- `id` : unique, en minuscules, sans espace ni accent. Il sert à la carte « à
  la une » (`CONFIG.vedette`) et au formulaire de visite.
- `transaction` : `'vente'` ou `'location'`. Pour une location, `prix` est le
  **loyer mensuel** et le site affiche « US$ 950 / mois ».
- `prix` : nombre entier en dollars US, **sans espace ni symbole**.
- `type` et `quartier` : écrits librement. Les filtres, la recherche de
  l'accueil, les quartiers du formulaire et le nombre de biens sur les tuiles
  se recalculent tout seuls. Un nouveau quartier ou un nouveau type apparaît
  partout sans rien toucher d'autre.
- `terrain` et `etiquette` sont facultatifs.
- `photos` : noms de fichiers déposés dans `ressources/images/`. La **première**
  est la photo de la carte ; toutes défilent dans la fiche.
- `atouts` : quatre à six points forts. Pensez à ce qui compte vraiment ici :
  citerne, inverter ou solaire, gardien, route asphaltée, parking.

L'ordre du tableau est l'ordre d'affichage. Les **six premières** maisons
s'affichent d'abord ; le bouton « Voir les 10 biens » montre les autres.
Mettez en tête les plus belles, en mélangeant ventes et locations.

### 5. Témoignages et FAQ

`TEMOIGNAGES` et `FAQ`, plus bas dans `main.js`, sont **des exemples**.

- Ne publiez que de **vrais avis**, avec l'accord des clients. Les avatars sont
  des initiales calculées à partir du nom (aucune photo de personne réelle).
- **Relisez chaque réponse de la FAQ** : elles engagent l'agence (honoraires
  dus à la signature, visite gratuite, vérification par un notaire, délais,
  conditions de location). Corrigez tout ce qui ne correspond pas à votre façon
  de travailler.

Les textes des autres sections (services, parcours, promesse) se modifient
directement dans `index.html`.

---

## Les photos

Les images de `ressources/images/` sont des **photos d'illustration** (Unsplash,
libres d'utilisation). Elles rendent le site présentable tout de suite, mais
elles ne montrent pas de vraies maisons Homecoming. **Ne laissez jamais une
photo d'illustration sur un bien réel** : un visiteur qui vient à la visite
doit retrouver la maison qu'il a vue.

| Fichier | Où il apparaît |
|---|---|
| `hero.jpg` | Grande photo d'accueil, plein écran |
| `promesse.jpg` | Section « Notre promesse » |
| `type-vente.jpg`, `type-location.jpg`, `type-appartement.jpg`, `type-villa.jpg` | Les quatre tuiles « Par où commencer » (`type-appartement.jpg` sert aussi à l'appartement Les Lauriers) |
| `bien-*.jpg` | Photo principale de chaque maison d'exemple |
| `salon-*.jpg`, `cuisine-1.jpg`, `salle-a-manger.jpg`, `terrasse.jpg`, `chambre-*.jpg`, `sdb-*.jpg` | Photos intérieures des fiches, **partagées** entre les maisons d'exemple |
| `citation.jpg` | Bande « Une maison, c'est l'endroit où l'on revient. » |

Pour les vraies maisons, prévoyez **quatre à six photos par bien** : la façade
(elle fait la carte), le salon, la cuisine, une chambre, la salle de bain, et
la vue ou le jardin s'il y en a.

- **Photographiez en fin d'après-midi**, lumières allumées : c'est la lumière
  chaude du site.
- **Format paysage**, sujet au centre : les photos sont recadrées.
- **Compressez avant de mettre en ligne** (par exemple sur
  [squoosh.app](https://squoosh.app)) : 1 200 px de large suffisent pour les
  biens, 2 000 px pour `hero.jpg`. Visez moins de 300 Ko par photo (600 Ko pour
  `hero.jpg`) : beaucoup de visiteurs sont sur données mobiles.

Le texte `alt` des photos (ce que lisent les personnes aveugles et les moteurs
de recherche) est écrit à la main dans `index.html` pour l'accueil et la
promesse. Pour les biens, il est déduit du **début du nom de fichier** :

| Le nom commence par | Texte lu |
|---|---|
| `bien-` | « Maison des Palmiers, vue de l'extérieur » |
| `salon`, `cuisine`, `salle-a-manger`, `terrasse`, `chambre`, `sdb` | « Le salon », « La cuisine »… |
| autre chose | le nom de la maison |

Nommez donc vos photos en commençant par ce qu'elles montrent :
`bien-palmiers.jpg` pour la façade, `salon-palmiers.jpg`, `chambre-palmiers.jpg`…

---

## Comment ça marche

**L'ordre de la page.** Accueil (« Bienvenue chez vous. ») → engagements →
Notre promesse → Par où commencer → Nos biens → Services → Parcours → citation
→ Votre maison idéale → Témoignages → FAQ → appel final → pied de page.

**Chercher une maison.** Trois chemins mènent aux mêmes filtres : la barre de
recherche de l'accueil (Acheter / Louer, quartier, budget), les quatre tuiles
« Par où commencer », et les filtres au-dessus des cartes. Si rien ne
correspond, le site propose de remplir le formulaire « maison idéale ».

**La fiche.** Un clic sur une carte ouvre la fiche : photos qui défilent
(flèches, glissé du doigt, flèches du clavier), prix, surface, atouts, et le
bouton « Réserver une visite de cette maison ».

**Réserver une visite.** Le panneau s'ouvre sur le côté depuis n'importe quel
bouton « Réserver une visite » ou « Visiter », **avec la maison déjà choisie**.
Le visiteur choisit une visite sur place ou **en vidéo sur WhatsApp** (pour la
diaspora), une date, un moment de la journée, puis envoie par WhatsApp ou par
e-mail. Le message reçu ressemble à ceci :

```
Bonjour Homecoming ! Je souhaite réserver une visite guidée.

Maison : La Maison Blanche (Delmas) — US$ 950 / mois
Visite : en vidéo sur WhatsApp
Date souhaitée : mardi 6 octobre, le matin (8 h – 12 h)
Nombre de personnes : 2

Nom : Marie Joseph
Téléphone : +509 3712 3456

Note : Je viens avec mes parents.
```

**La maison idéale.** Projet (acheter ou louer : les budgets changent en
conséquence), type, quartiers, budget, chambres, salles de bain, indispensables
(citerne, solaire, gardien…), date d'emménagement, un texte libre, et où vit le
visiteur aujourd'hui (en Haïti ou à l'étranger, avec la ville) :

```
Bonjour Homecoming ! Voici la maison que je recherche.

Projet : louer
Type : Villa
Quartiers : Delmas, Tabarre
Budget : US$ 600 – 1 000 / mois
Chambres : 3
Indispensable : Citerne, Solaire / inverter
Emménagement : Dès que possible

Ma maison idéale :
Une galerie pour les soirées.

Nom : Nadège Pierre
Téléphone : +1 617 555 0100
E-mail : nadege@example.com
J'habite : à l'étranger (Boston, États-Unis)
```

Rien n'est envoyé sans que le visiteur le décide : avec WhatsApp ou la
messagerie, il voit le message et appuie lui-même sur « Envoyer ». Aucun
paiement, aucun serveur.

**Les animations.** Les grands titres apparaissent mot à mot, la phrase de
« Notre promesse » s'éclaire au fil du défilement, les chiffres comptent, la
photo de la citation glisse légèrement. Tout s'arrête pour les visiteurs qui
ont demandé moins d'animations à leur téléphone ou ordinateur.

**Les couleurs.** Elles se règlent en haut de `style.css`. La terre cuite des
boutons (`--terre: #A9532F`) est un peu plus foncée que la nuance de départ,
pour que le texte blanc reste lisible (contraste AA).

---

## Mettre en ligne

Le site est fait de fichiers statiques : il s'héberge gratuitement.

- **Netlify Drop** — allez sur [app.netlify.com/drop](https://app.netlify.com/drop)
  et glissez le dossier `Homecoming` dans la page. En ligne en une minute.
- **GitHub Pages** — poussez le dossier dans un dépôt, puis
  *Settings → Pages → Deploy from branch*.

Ensuite, achetez un nom de domaine (`homecoming.ht`, par exemple) et
rattachez-le depuis l'hébergeur. Pensez alors à mettre la même adresse dans
`CONFIG.email`.

---

## Vérifié

- Edge (moteur Chromium), en local depuis `index.html`
- Téléphone 375 px, tablette 768 px, ordinateur 1440 px : aucun défilement
  horizontal de la page, y compris fiche ouverte
- Filtres, recherche de l'accueil, tuiles, « Voir les 10 biens », état « aucun
  bien » : testés
- Fiche : carrousel (boutons et clavier), passage vers la réservation avec la
  maison présélectionnée : testés
- Formulaires : champs obligatoires, téléphone trop court, e-mail incomplet,
  messages WhatsApp composés, branche e-mail sans compte, envoi Formspree réussi
  puis en panne (réseau simulé) : testés
- Clavier : lien d'évitement, `Échap` ferme les fenêtres et le focus revient au
  bouton d'origine, le focus reste dans le panneau ouvert
- Menu mobile et bouton flottant « Réserver une visite » : testés
- `prefers-reduced-motion` respecté : titres, chiffres et apparitions affichés
  d'un coup, fermetures sans animation
- Aucune erreur dans la console

**Pas encore vérifié**, faute des vrais comptes : la réception réelle d'une
demande par Formspree et l'ouverture d'une conversation WhatsApp vers le vrai
numéro. Faites un essai de chaque dès qu'ils sont configurés.
