<div align="center">

# 🎬 CinéSearch

**Recherche des films, explore les tendances et consulte chaque fiche en détail, dans une interface inspirée de Netflix.**

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)
![OMDb API](https://img.shields.io/badge/API-OMDb-F5C518)
![Responsive](https://img.shields.io/badge/Design-Responsive-e50914)

<img src="docs/screenshots/home-hero.png" alt="Page d'accueil de CinéSearch avec le film à la une" width="92%">

</div>

---

## Sommaire

- [À propos du projet](#à-propos-du-projet)
- [Fonctionnalités](#fonctionnalités)
- [Aperçu de l'application](#aperçu-de-lapplication)
- [Technologies utilisées](#technologies-utilisées)
- [Architecture du projet](#architecture-du-projet)
- [Routes de l'application](#routes-de-lapplication)
- [API OMDb](#api-omdb)
- [Installation et lancement](#installation-et-lancement)
- [Configuration de la clé API](#configuration-de-la-clé-api)
- [Déploiement](#déploiement)
- [Pistes d'amélioration](#pistes-damélioration)

---

## À propos du projet

**CinéSearch** est une application web développée avec **React** qui permet de rechercher des films et d'en consulter la fiche complète : synopsis, acteurs, genre, durée et note IMDB.

Les données proviennent de l'**API OMDb**. L'interface reprend les codes d'une plateforme de streaming : thème sombre, film à la une, rangées de cartes à faire défiler et fiches détaillées avec arrière-plan flouté.

Ce projet a été réalisé dans le cadre de la formation **Développement Digital (OFPPT)** pour mettre en pratique les notions de composants React, de routage, de gestion d'état et de consommation d'API REST.

---

## Fonctionnalités

| Fonctionnalité | Description | Composant |
| --- | --- | --- |
| **Recherche de films** | Saisie d'un terme dans le formulaire et affichage des résultats correspondants. | `SearchForm`, `Movies` |
| **Cartes de films** | Chaque résultat affiche l'affiche, le titre et l'année. Un clic ouvre la fiche. | `MovieCard` |
| **Fiche détaillée** | Synopsis, acteurs, genre, réalisateur, durée et note IMDB. | `MovieDetails` |
| **Films en tendance** | La page d'accueil présente une sélection de films à partir de leurs identifiants IMDb. | `Home`, `MovieRow` |
| **Film à la une** | Un grand bandeau met en avant le premier film des tendances. | `Hero` |
| **Navigation** | Barre de navigation fixe, transparente en haut de page puis opaque au défilement. | `Navbar` |
| **Page « À propos »** | Présentation de l'application et des technologies utilisées. | `About` |
| **Gestion des erreurs** | Messages clairs : chargement en cours, aucun résultat, limite de l'API atteinte. | Toutes les pages |

---

## Aperçu de l'application

### 1. Page d'accueil : le film à la une

Le bandeau principal met en avant un film avec son titre, sa note IMDB, son année, sa classification, sa durée et un extrait du synopsis. Deux boutons permettent d'ouvrir la fiche du film ou d'aller vers la recherche. L'arrière-plan est une version floutée de l'affiche, pour garder une ambiance cinéma.

<p align="center">
  <img src="docs/screenshots/home-hero.png" alt="Bandeau principal de la page d'accueil" width="92%">
</p>

### 2. Page d'accueil : les rangées de films

Sous le bandeau, les films sont regroupés par rangées horizontales : les **films en tendance**, puis des sélections thématiques. Chaque rangée se fait défiler à la souris, au doigt ou avec les flèches qui apparaissent au survol. Les cartes grossissent légèrement quand on passe dessus.

<p align="center">
  <img src="docs/screenshots/home-rows.png" alt="Rangées de films de la page d'accueil" width="92%">
</p>

### 3. Recherche de films

Le formulaire de la page **Films** interroge l'API avec le terme saisi. Les résultats s'affichent sous forme de cartes (affiche, titre, année). Le terme est conservé dans l'URL (`/movies?q=spider`), ce qui permet de revenir aux résultats avec le bouton retour du navigateur ou de partager le lien.

<p align="center">
  <img src="docs/screenshots/recherche.png" alt="Page de recherche avec les résultats pour « spider »" width="92%">
</p>

### 4. Fiche détaillée d'un film

Un clic sur une carte ouvre la fiche complète : grande affiche, titre, note IMDB, année, classification, durée, synopsis, genre, acteurs et réalisateur. L'arrière-plan reprend l'affiche en version floutée.

<p align="center">
  <img src="docs/screenshots/details.png" alt="Fiche détaillée d'un film" width="92%">
</p>

### 5. Page « À propos »

Cette page présente l'application, la source des données et les technologies utilisées.

<p align="center">
  <img src="docs/screenshots/a-propos.png" alt="Page À propos" width="92%">
</p>

---

## Technologies utilisées

| Technologie | Rôle |
| --- | --- |
| [React 18](https://react.dev) | Construction de l'interface en composants |
| [Vite](https://vitejs.dev) | Serveur de développement et build rapides |
| [React Router 6](https://reactrouter.com) | Navigation entre les pages sans rechargement |
| [OMDb API](https://www.omdbapi.com) | Source des données des films |
| CSS pur | Mise en forme (variables CSS, grid, flexbox, responsive) |
| Hooks React | `useState`, `useEffect`, `useRef`, `useParams`, `useSearchParams`, `useNavigate` |

---

## Architecture du projet

```
movie-app/
├── docs/
│   └── screenshots/          # Captures d'écran du README
├── src/
│   ├── components/
│   │   ├── Navbar.js         # Barre de navigation fixe
│   │   ├── Hero.js           # Bandeau « film à la une »
│   │   ├── MovieRow.js       # Rangée horizontale de cartes
│   │   ├── MovieCard.js      # Carte d'un film (affiche, titre, année)
│   │   └── SearchForm.js     # Formulaire de recherche
│   ├── pages/
│   │   ├── Home.js           # Accueil : hero + films en tendance
│   │   ├── Movies.js         # Recherche et résultats
│   │   ├── MovieDetails.js   # Fiche complète d'un film
│   │   └── About.js          # À propos
│   ├── api.js                # Appels à l'API OMDb
│   ├── App.jsx               # Déclaration des routes
│   ├── main.jsx              # Point d'entrée de l'application
│   └── index.css             # Styles globaux
├── index.html
├── vite.config.js
├── vercel.json               # Redirection pour le routage côté client
└── package.json
```

### Rôle des composants

```
App
├── Navbar
└── Routes
    ├── Home          →  Hero  +  MovieRow  →  MovieCard
    ├── Movies        →  SearchForm  +  MovieCard
    ├── MovieDetails
    └── About
```

- **Composants** (`components/`) : éléments réutilisables et sans logique de page.
- **Pages** (`pages/`) : chaque page récupère ses données, gère les états de chargement et d'erreur, puis assemble les composants.
- **`api.js`** : centralise tous les appels réseau, ce qui évite de répéter l'URL et la clé dans les composants.

---

## Routes de l'application

| URL | Page | Contenu |
| --- | --- | --- |
| `/` | `Home` | Film à la une et rangées de films |
| `/movies` | `Movies` | Formulaire de recherche |
| `/movies?q=batman` | `Movies` | Résultats de la recherche « batman » |
| `/movie/:id` | `MovieDetails` | Fiche du film (ex. `/movie/tt0372784`) |
| `/about` | `About` | Présentation de l'application |

---

## API OMDb

L'application utilise deux endpoints de l'[API OMDb](https://www.omdbapi.com) :

| Usage | Requête | Paramètre |
| --- | --- | --- |
| Rechercher des films | `https://www.omdbapi.com/?apikey=VOTRE_CLE&s=batman` | `s` : mot recherché |
| Détails d'un film | `https://www.omdbapi.com/?apikey=VOTRE_CLE&i=tt0372784` | `i` : identifiant IMDb |

**Films en tendance** de la page d'accueil, chargés par identifiant :

| Identifiant | Film |
| --- | --- |
| `tt0111161` | The Shawshank Redemption |
| `tt0068646` | The Godfather |
| `tt0468569` | The Dark Knight |
| `tt0167260` | The Lord of the Rings: The Return of the King |

> L'API renvoie `"Response": "False"` accompagné d'un message d'erreur lorsqu'aucun résultat n'existe ou que la limite de requêtes est atteinte. Ces cas sont gérés et affichés à l'utilisateur.

---

## Installation et lancement

### Prérequis

- [Node.js](https://nodejs.org) (version LTS recommandée)
- Une clé API gratuite OMDb (voir plus bas)

### Étapes

```bash
# 1. Cloner le dépôt
git clone <url-du-depot>
cd movie-app

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

L'application est alors disponible sur **http://localhost:5173**.

### Autres commandes

| Commande | Action |
| --- | --- |
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Génère la version de production dans `dist/` |
| `npm run preview` | Prévisualise la version de production |

---

## Configuration de la clé API

1. Demande une clé gratuite sur [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx) (1 000 requêtes par jour).
2. Clique sur le lien d'activation reçu par e-mail.
3. Remplace la clé dans `src/api.js` :

```js
const API_KEY = "ta-cle-ici";
```

> **Bonne pratique :** une clé publiée sur un dépôt public peut être utilisée par d'autres personnes. Pour un projet en production, stocke-la dans un fichier `.env` non versionné.

---

## Déploiement

Le projet est prêt pour un déploiement sur **Vercel** :

1. Pousse le projet sur GitHub.
2. Importe le dépôt sur [vercel.com](https://vercel.com).
3. Vercel détecte Vite automatiquement : commande de build `npm run build`, dossier de sortie `dist`.

Le fichier `vercel.json` redirige toutes les URL vers l'application, ce qui évite une erreur 404 lorsqu'on recharge une page comme `/movie/tt0372784`.

---

## Pistes d'amélioration

- Pagination des résultats de recherche
- Filtres par année ou par type (film, série)
- Liste de favoris sauvegardée dans le navigateur
- Bande-annonce intégrée dans la fiche du film
- Stockage de la clé API dans une variable d'environnement
- Thème clair en option

---

<div align="center">

Projet réalisé par **Safae** · Formation Développement Digital, OFPPT

Données fournies par [OMDb API](https://www.omdbapi.com)

</div>
