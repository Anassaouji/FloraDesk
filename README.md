<p align="center">
  <img src="assets/images/Logo.png" alt="Logo FloraDesk" width="240">
</p>

<h1 align="center">FloraDesk — Gestion de pépinière & météo agricole</h1>

<p align="center">
  Application web de gestion d'inventaire et d'aide à l'entretien des plantes.
</p>

<p align="center">
  <a href="https://floradesk-mauve.vercel.app/">Application en ligne</a> ·
  <a href="https://aoujianass.atlassian.net/jira/software/projects/FLORADESK/boards/71">Tableau Jira</a> ·
  <a href="https://www.canva.com/design/DAHcyYKTfJc/DgRRLPacfmElQJWK-FHC0w/edit?ui=e30">Présentation</a>
</p>

## Présentation

FloraDesk est une application Front-End développée dans le cadre de la formation YouCode et de la soutenance croisée n°1. Elle permet au responsable d'une pépinière de centraliser la gestion de ses plantes, de suivre son stock et de consulter les conditions météorologiques locales afin d'adapter leur entretien.

## Contexte et problématique

La gestion manuelle des stocks sur papier peut entraîner des erreurs de comptage, des ruptures imprévues et des difficultés à anticiper les besoins d'arrosage. FloraDesk répond à ces problématiques en proposant une interface centralisée, responsive et interactive, développée sans framework JavaScript.

## Fonctionnalités

### Gestion de l'inventaire

- Chargement initial des plantes depuis le fichier local `plants.json`.
- Affichage dynamique des plantes sous forme de cartes.
- Ajout, modification et suppression des plantes (CRUD), avec confirmation avant suppression.
- Validation des formulaires avec des expressions régulières (Regex) et messages d'erreur.
- Alerte visuelle « Stock critique » lorsque la quantité est inférieure ou égale à 5.
- Recherche dynamique par nom commun ou scientifique.
- Filtrage par catégorie et tri par nom, prix ou quantité.
- Affichage d'un état vide lorsqu'aucun résultat n'est disponible.

### Tableau de bord

- Nombre de références en stock.
- Quantité totale des plantes.
- Valeur financière de l'inventaire en dirhams (DH).
- Actualisation des indicateurs après chaque opération CRUD.

### Météo agricole

- Recherche d'une ville via l'API de géocodage Open-Meteo.
- Consultation de la température actuelle, de la vitesse du vent et des précipitations.
- Conseils d'entretien dynamiques selon les conditions météorologiques.
- Gestion des états de chargement, des erreurs réseau et des villes introuvables.
- Sauvegarde de la dernière ville recherchée avec `localStorage` et restauration au rechargement de la page.

### Interface utilisateur

- Interface responsive pour mobile, tablette et ordinateur.
- Structure HTML sémantique, labels et attributs ARIA adaptés.
- Mise à jour dynamique de l'interface sans rechargement de page.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| HTML5 | Structure sémantique de l'interface |
| CSS3 & Tailwind CSS | Mise en page, design et responsive |
| JavaScript Vanilla ES6+ | Logique métier, manipulation du DOM, événements et modules |
| JSON | Source initiale de l'inventaire |
| Fetch API & async/await | Chargement asynchrone des données |
| Open-Meteo API | Géocodage et données météorologiques |
| LocalStorage | Persistance de la dernière ville météo |
| Git & GitHub | Gestion de versions et suivi du code source |
| Jira | Planification et suivi Agile |
| Vercel | Déploiement de l'application |

## Architecture du projet

```text
FloraDesk/
├── assets/
│   ├── icons/
│   └── images/
│       ├── 271653.jfif
│       ├── defaultImage.avif
│       ├── delete.png
│       ├── edit.png
│       └── Logo.png
├── css/
│   └── style.css
├── data/
│   └── plants.json
├── js/
│   ├── api.js
│   ├── crud.js
│   ├── filters.js
│   ├── main.js
│   ├── meteo.js
│   ├── meteoAPI.js
│   ├── storage.js
│   ├── ui.js
│   └── validation.js
├── .gitignore
├── index.html
└── README.md
```

L'organisation modulaire sépare les opérations CRUD, les filtres, la validation, les appels API, la persistance locale et le rendu de l'interface. Le fichier `main.js` constitue le point d'entrée de l'application.

## API et gestion des données

FloraDesk utilise deux services publics Open-Meteo :

- [Geocoding API](https://open-meteo.com/en/docs/geocoding-api) : conversion du nom d'une ville en coordonnées géographiques.
- [Weather Forecast API](https://open-meteo.com/en/docs) : récupération des conditions météorologiques à partir de ces coordonnées.

Les données de l'inventaire sont chargées depuis `data/plants.json` et manipulées en mémoire. La dernière ville météo est conservée dans le navigateur afin de restaurer la recherche et de récupérer les données météo actuelles lors du prochain chargement.

## Installation et lancement

### Prérequis

- Git
- Visual Studio Code avec l'extension Live Server
- Un navigateur web moderne et une connexion Internet pour les services externes

### Étapes

1. Cloner le dépôt :

   ```bash
   git clone https://github.com/Anassaouji/FloraDesk.git
   ```

2. Ouvrir le dossier du projet :

   ```bash
   cd FloraDesk
   code .
   ```

3. Dans VS Code, ouvrir `index.html`, puis effectuer un clic droit et sélectionner **Open with Live Server**.

L'utilisation d'un serveur HTTP local permet de charger correctement les modules JavaScript et le fichier JSON via `fetch()`.

L'application est également accessible directement sur [Vercel](https://floradesk-mauve.vercel.app/).

## Captures d'écran

<!-- Ajouter les captures finales du projet dans assets/images/screenshots/ et décommenter les lignes suivantes.
![Tableau de bord FloraDesk](assets/images/screenshots/dashboard.png)
![Formulaire de gestion des plantes](assets/images/screenshots/formulaire.png)
![Widget météo](assets/images/screenshots/meteo.png)
-->

## Gestion de projet et versioning

Le projet s'inscrit dans une démarche Agile sur cinq jours, du 30 novembre au 4 décembre 2026. La planification est organisée autour d'epics, de user stories et de sous-tâches sur Jira.

Les trois axes de développement sont l'intégration responsive, la logique JavaScript et le CRUD, puis l'asynchronisme et la consommation d'API. Git et GitHub assurent le suivi des évolutions du code, avec une organisation par branches et des commits conventionnels.

## Liens utiles

| Ressource | Lien |
| --- | --- |
| Application déployée | [FloraDesk sur Vercel](https://floradesk-mauve.vercel.app/) |
| Code source | [Dépôt GitHub](https://github.com/Anassaouji/FloraDesk.git) |
| Gestion de projet | [Tableau Jira](https://aoujianass.atlassian.net/jira/software/projects/FLORADESK/boards/71) |
| Support de soutenance | [Présentation Canva](https://www.canva.com/design/DAHcyYKTfJc/DgRRLPacfmElQJWK-FHC0w/edit?ui=e30) |

## Auteur

**Anass Aouji** — Apprenant en développement web chez YouCode.

[Profil GitHub](https://github.com/Anassaouji) · [LinkedIn](https://www.linkedin.com/in/anass-aouji)

Projet individuel — Année de formation 2026–2027 · Soutenance du 7 décembre 2026.
