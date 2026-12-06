# FloraDesk — Gestion de pépinière & météo agricole

FloraDesk est une application web de gestion de pépinière réalisée dans le cadre de la formation **Développeur Web et Web Mobile — YouCode / Simplon**.

L'application centralise la gestion de l'inventaire des plantes, le suivi des stocks et la consultation des conditions météorologiques afin de faciliter la gestion quotidienne d'une pépinière.

Développée avec **JavaScript Vanilla ES6+**, **Tailwind CSS** et **Axios**, FloraDesk repose sur une architecture modulaire et une interface responsive regroupant l'ensemble des fonctionnalités sur une seule page.

## Liens du projet

- [Dépôt GitHub](https://github.com/Choubriaya/FloraDesk)
- [Branche de développement](https://github.com/Choubriaya/FloraDesk/tree/develop)
- [Tableau Jira](https://ayachoubri.atlassian.net/jira/software/projects/FLOR/boards/101?filter=&groupBy=none)

## Aperçu de l'application

### Tableau de bord

![Tableau de bord FloraDesk](./assets/images/dashbord.png)

### Formulaire d'ajout et de modification

![Formulaire FloraDesk](./assets/images/dashbord-ajout.png)

## Fonctionnalités

### Tableau de bord et indicateurs de performance

Le tableau de bord fournit une vision globale de l'état de la pépinière à travers quatre indicateurs calculés dynamiquement.

| Indicateur | Description |
| --- | --- |
| Nombre de références | Nombre total de références présentes dans l'inventaire. |
| Unités en stock | Somme des quantités disponibles pour toutes les plantes. |
| Valeur de l'inventaire | Somme des quantités multipliées par leurs prix unitaires, exprimée en DH. |
| Stock critique | Nombre de références dont la quantité est inférieure ou égale à 5. |

Les indicateurs sont calculés à l'aide de la méthode JavaScript `forEach()` et sont actualisés après chaque opération d'ajout, de modification ou de suppression.

### Gestion de l'inventaire

Les données initiales des plantes sont chargées depuis un fichier JSON local à l'aide de la bibliothèque Axios.

Les plantes sont affichées dynamiquement sous forme de cartes contenant :

- Le nom commun.
- Le nom scientifique.
- La catégorie.
- L'exposition.
- La fréquence d'arrosage.
- La quantité disponible.
- Le prix unitaire en dirhams.
- L'image de la plante.
- Les boutons de modification et de suppression.

Les cartes sont générées dynamiquement grâce à la manipulation du DOM.

### Catégories de plantes

L'inventaire permet de gérer plusieurs catégories de plantes.

| Catégorie | Description |
| --- | --- |
| Plante d'intérieur | Plantes adaptées aux espaces intérieurs. |
| Aromatique | Plantes utilisées notamment pour leurs propriétés aromatiques. |
| Arbre fruitier | Arbres produisant des fruits. |
| Succulente | Plantes capables de stocker de l'eau dans leurs tissus. |

### Opérations CRUD

L'application implémente les quatre opérations CRUD permettant de gérer le cycle de vie des données.

| Opération | Fonctionnalité | Implémentation |
| --- | --- | --- |
| Create | Ajouter une plante | Formulaire, validation et ajout au tableau avec `push()`. |
| Read | Consulter les plantes | Chargement des données JSON avec Axios et affichage dynamique. |
| Update | Modifier une plante | Recherche par identifiant, préremplissage du formulaire et mise à jour des données. |
| Delete | Supprimer une plante | Confirmation avec SweetAlert2 et suppression avec `filter()`. |

#### Ajout d'une plante

L'utilisateur peut ajouter une nouvelle plante à travers un formulaire intégré dans une boîte de dialogue HTML `dialog`.

Lors de l'ajout :

- Les données du formulaire sont récupérées.
- Les champs sont validés.
- Un identifiant est généré au format `plt-XXX`.
- Les valeurs numériques sont converties avec `Number()`.
- La nouvelle plante est ajoutée au tableau.
- L'inventaire et les indicateurs sont actualisés.

#### Modification d'une plante

Lorsqu'une plante est sélectionnée pour modification, ses informations sont récupérées à l'aide de la méthode `find()`.

Le formulaire est automatiquement prérempli avec les données existantes.

Après validation, la référence correspondante est mise à jour tout en conservant son identifiant initial.

#### Suppression d'une plante

La suppression d'une plante nécessite une confirmation de l'utilisateur à travers une boîte de dialogue SweetAlert2.

En cas d'annulation, aucune modification n'est effectuée.

Après confirmation :

- La plante est retirée du tableau avec `filter()`.
- L'inventaire est actualisé.
- Les indicateurs sont recalculés.
- Un message de confirmation est affiché.

### Validation des formulaires

La validation des données repose sur JavaScript et les expressions régulières (Regex).

Elle est effectuée pendant la saisie et lors de la soumission du formulaire.

| Champ | Règle de validation |
| --- | --- |
| Nom commun | Champ obligatoire avec contrôle du format et de la longueur. |
| Nom scientifique | Format et longueur contrôlés par Regex. |
| Catégorie | Sélection obligatoire. |
| Exposition | Champ obligatoire. |
| Fréquence d'arrosage | Sélection parmi les valeurs proposées. |
| Quantité | Nombre entier positif ou nul. |
| Prix unitaire | Nombre positif ou nul, avec deux décimales maximum. |
| URL de l'image | Adresse HTTP ou HTTPS lorsqu'elle est renseignée. |

Des messages d'erreur sont affichés sous les champs lorsque les données saisies ne respectent pas les règles définies.

Cette validation permet de limiter les erreurs de saisie et de maintenir la cohérence des données de l'inventaire.

### Gestion du stock critique

Une plante est considérée en stock critique lorsque sa quantité est inférieure ou égale à 5.

```javascript
plant.quantity <= 5
```

Le nombre de références concernées est affiché dans un indicateur dédié du tableau de bord.

Cette fonctionnalité permet d'identifier rapidement les besoins de réapprovisionnement de la pépinière.

### Gestion de l'arrosage

Chaque plante possède une fréquence d'arrosage permettant de préciser ses besoins en eau.

| Fréquence | Description |
| --- | --- |
| Faible | Plantes nécessitant peu d'arrosage. |
| Modéré | Plantes nécessitant un arrosage régulier et équilibré. |
| Fréquent | Plantes nécessitant un apport en eau plus fréquent. |

Cette information est disponible dans les cartes de l'inventaire ainsi que dans le formulaire d'ajout et de modification.

### Recherche, filtrage et tri

L'inventaire propose plusieurs fonctionnalités facilitant la consultation et l'organisation des plantes.

#### Recherche dynamique

La recherche permet de retrouver une plante à partir de :

- Son nom commun.
- Son nom scientifique.

Elle est effectuée sans distinction entre les majuscules et les minuscules grâce aux méthodes `toLowerCase()` et `includes()`.

#### Filtrage par catégorie

L'utilisateur peut afficher uniquement les plantes appartenant à une catégorie sélectionnée ou consulter l'ensemble des références.

#### Tri des plantes

| Critère | Ordre |
| --- | --- |
| Nom | A–Z / Z–A |
| Prix | Croissant / Décroissant |
| Quantité | Croissante / Décroissante |

Les différents critères de recherche, de filtrage et de tri peuvent être combinés.

Les traitements sont réalisés à l'aide des méthodes `filter()`, `sort()` et `localeCompare()`.

Une copie du tableau initial est créée avec le Spread Operator afin d'éviter de modifier directement l'ordre du tableau principal pendant le tri.

```javascript
let res = [...plantsList]
```

## Intégration de l'API météo

FloraDesk intègre les services **Open-Meteo** afin de récupérer les conditions météorologiques actuelles d'une ville et de proposer des conseils adaptés à l'entretien des plantes.

Les requêtes HTTP sont réalisées à l'aide de la bibliothèque **Axios**.

### Services utilisés

| API | Description |
| --- | --- |
| [Geocoding API](https://open-meteo.com/en/docs/geocoding-api) | Conversion du nom d'une ville en coordonnées géographiques. |
| [Forecast API](https://open-meteo.com/en/docs) | Récupération des conditions météorologiques à partir des coordonnées géographiques. |

### Endpoints

```text
https://geocoding-api.open-meteo.com/v1/search

https://api.open-meteo.com/v1/forecast
```

### Sélection de la ville

L'application dispose d'une liste locale de villes enregistrée dans le fichier `data/meteo.js`.

Les suggestions sont générées dynamiquement à l'aide de la méthode `map()` et intégrées dans un élément HTML `datalist`.

L'utilisateur peut :

- Sélectionner une ville parmi les suggestions.
- Saisir manuellement le nom d'une autre ville.
- Consulter les conditions météorologiques de la ville recherchée.

La ville affichée par défaut est **Youssoufia**.

### Données météorologiques

| Donnée | Paramètre Open-Meteo | Unité |
| --- | --- | --- |
| Température | `temperature_2m` | °C |
| Vitesse du vent | `wind_speed_10m` | km/h |
| Précipitations | `precipitation` | mm |
| Code météorologique | `weather_code` | Code WMO |

### Flux de fonctionnement

```text
Saisie ou sélection d'une ville
              ↓
        Geocoding API
              ↓
     Latitude et longitude
              ↓
         Forecast API
              ↓
    Données météorologiques
              ↓
       Analyse des données
              ↓
         Conseil agricole
              ↓
      Affichage dans le DOM
```

### Conseils agricoles dynamiques

L'application analyse les données météorologiques afin de générer automatiquement un conseil agricole adapté aux conditions observées.

| Condition météorologique | Conseil proposé |
| --- | --- |
| Pluie ou précipitations | Suspendre l'arrosage extérieur et vérifier le drainage. |
| Vent fort | Protéger les plantes fragiles et les jeunes plants. |
| Température élevée | Arroser tôt le matin ou le soir et protéger les plantes sensibles. |
| Température basse | Réduire l'arrosage et protéger les plantes sensibles au froid. |
| Brouillard | Espacer les arrosages. |
| Ciel dégagé | Surveiller l'évaporation des plantes exposées au soleil. |
| Temps nuageux | Maintenir un arrosage modéré. |
| Conditions stables | Poursuivre l'entretien habituel de la pépinière. |

Les conseils sont générés à l'aide de structures conditionnelles JavaScript.

### Gestion des états de l'interface

Des fonctions dédiées permettent de contrôler les différents états de l'interface.

| État | Description |
| --- | --- |
| Loading | Affichage d'éléments de chargement pendant la récupération des données. |
| Success | Affichage de l'inventaire ou des informations météorologiques récupérées. |
| Error | Affichage d'un message lorsque l'état d'erreur est déclenché. |

Les opérations asynchrones utilisent `async/await`, les Promises et les méthodes Axios.

Aucune clé API n'est nécessaire pour utiliser Open-Meteo dans le cadre de ce projet.

## Gestion des données

Les données initiales de l'inventaire sont stockées dans le fichier `data/plants.JSON`.

Au démarrage, les données sont récupérées à l'aide d'une requête Axios et enregistrées dans le tableau JavaScript `plantsList`.

```javascript
let plantsList = []
```

Ce tableau représente l'état principal de l'inventaire pendant l'utilisation de l'application.

### Structure des données

Chaque plante est représentée par un objet JavaScript contenant les propriétés suivantes.

| Propriété | Type | Description |
| --- | --- | --- |
| `id` | String | Identifiant de la plante. |
| `name` | String | Nom commun. |
| `scientificName` | String | Nom scientifique. |
| `category` | String | Catégorie de la plante. |
| `exposition` | String | Exposition nécessaire. |
| `watering` | String | Fréquence d'arrosage. |
| `quantity` | Number | Quantité disponible. |
| `price` | Number | Prix unitaire en DH. |
| `image` | String | Adresse de l'image. |

### Chargement des données

Le chargement du catalogue initial est réalisé avec Axios.

```javascript
export async function Plants() {
    const res = await axios.get('./data/plants.JSON')
    return res.data.plants
}
```

### Flux de données

```text
       Fichier plants.JSON
                ↓
           Axios GET
                ↓
         Tableau plantsList
                ↓
         Opérations CRUD
                ↓
    Recherche, filtrage et tri
                ↓
      Actualisation des cartes
                ↓
        Recalcul des KPIs
```

Les modifications sont effectuées en mémoire pendant la session en cours.

Le fichier JSON initial n'est pas modifié directement par les opérations CRUD.

## Architecture du projet

FloraDesk repose sur une architecture JavaScript modulaire permettant de séparer la logique métier, les requêtes HTTP, la validation et la gestion de l'interface utilisateur.

### Arborescence

```text
FloraDesk/
│
├── index.html
│
├── JS/
│   ├── api.js
│   ├── main.js
│   ├── ui.js
│   └── validation.js
│
├── data/
│   ├── meteo.js
│   └── plants.JSON
│
└── README.md
```

### Rôle des fichiers

| Fichier | Responsabilité |
| --- | --- |
| [index.html](./index.html) | Structure de l'interface, tableau de bord, météo, inventaire et formulaire. |
| [JS/main.js](./JS/main.js) | Initialisation de l'application, gestion des événements, opérations CRUD, filtres et logique météorologique. |
| [JS/api.js](./JS/api.js) | Chargement des données JSON et communication avec les API Open-Meteo à l'aide d'Axios. |
| [JS/ui.js](./JS/ui.js) | Manipulation du DOM, génération des cartes, gestion du formulaire, calcul des KPIs et affichage des informations météorologiques. |
| [JS/validation.js](./JS/validation.js) | Validation des champs avec Regex et affichage des messages d'erreur. |
| [data/plants.JSON](./data/plants.JSON) | Catalogue initial des plantes. |
| [data/meteo.js](./data/meteo.js) | Liste locale des villes utilisées pour les suggestions de recherche météorologique. |

### Séparation des responsabilités

| Couche | Responsabilité |
| --- | --- |
| Interface utilisateur | Structure HTML, Tailwind CSS et manipulation du DOM. |
| Logique métier | Gestion des opérations CRUD, recherche, filtrage et tri. |
| Validation | Contrôle des données saisies dans le formulaire. |
| Services API | Requêtes HTTP avec Axios et récupération des données météorologiques. |
| Données | Catalogue JSON, liste des villes et tableau JavaScript en mémoire. |

Les modules JavaScript communiquent entre eux à l'aide des instructions `import` et `export`.

Cette organisation permet de faciliter la maintenance, la réutilisation des fonctions et la lisibilité du code.

### Flux des interactions

```text
        Interface utilisateur
                  ↓
         Événement utilisateur
                  ↓
              main.js
                  ↓
       Validation si nécessaire
                  ↓
       Mise à jour de plantsList
                  ↓
               ui.js
                  ↓
         Actualisation du DOM
```

## Concepts JavaScript utilisés

| Concept | Utilisation |
| --- | --- |
| Modules ES6 | Organisation du code avec `import` et `export`. |
| Tableaux et objets | Représentation et gestion des données des plantes. |
| `forEach()` | Génération des cartes, calcul des KPIs et modification des références. |
| `map()` | Génération dynamique des suggestions de villes. |
| `filter()` | Recherche, filtrage et suppression des plantes. |
| `find()` | Recherche d'une plante à partir de son identifiant. |
| `sort()` | Tri des plantes selon différents critères. |
| `push()` | Ajout d'une nouvelle plante au tableau. |
| `includes()` | Recherche de texte dans les noms des plantes. |
| `localeCompare()` | Tri alphabétique des noms. |
| `padStart()` | Formatage des identifiants des plantes. |
| Spread Operator | Copie du tableau et ajout des options dans le DOM. |
| `Number()` | Conversion des valeurs numériques du formulaire. |
| Regex | Validation des données saisies. |
| `async/await` | Gestion des opérations asynchrones. |
| Promises | Traitement des réponses HTTP avec `.then()` et `.catch()`. |
| `dataset` | Association des boutons aux identifiants des plantes. |
| Délégation d'événements | Gestion des boutons des cartes générées dynamiquement. |
| DOM | Création et actualisation dynamique de l'interface. |

## Technologies utilisées

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)
![SweetAlert2](https://img.shields.io/badge/SweetAlert2-FF6B6B?style=for-the-badge)
![Open-Meteo](https://img.shields.io/badge/Open--Meteo-16A34A?style=for-the-badge)

| Technologie | Utilisation |
| --- | --- |
| HTML5 | Structure des pages, formulaires et boîtes de dialogue natives. |
| Tailwind CSS | Stylisation de l'interface et responsive design. |
| JavaScript Vanilla ES6+ | Logique métier, événements et manipulation du DOM. |
| Axios | Requêtes HTTP et récupération des données. |
| JSON | Stockage des données initiales. |
| Regex | Validation des formulaires. |
| SweetAlert2 | Confirmation des suppressions et messages de succès. |
| Open-Meteo | Récupération des informations météorologiques. |

Les bibliothèques Tailwind CSS, Axios et SweetAlert2 sont intégrées directement à l'aide de CDN.

## Outils de développement

![VS Code](https://img.shields.io/badge/VS_Code-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Jira](https://img.shields.io/badge/Jira-0052CC?style=for-the-badge&logo=jira&logoColor=white)

| Outil | Utilisation |
| --- | --- |
| Visual Studio Code | Édition et développement du code source. |
| Git | Gestion des versions du projet. |
| GitHub | Hébergement du dépôt et suivi des modifications. |
| Jira | Planification et suivi des tâches. |
| Live Server | Lancement de l'application en local. |
| Chrome DevTools | Inspection, débogage et tests responsive. |

## Responsive design

L'interface est conçue avec Tailwind CSS afin de s'adapter aux différentes tailles d'écran.

Les sections du tableau de bord, du widget météorologique et de l'inventaire utilisent des grilles et des dispositions flexibles.

| Appareil | Largeur de référence |
| --- | --- |
| Mobile | 375 px |
| Tablette | 768 px |
| Desktop | 1440 px |

L'objectif est de proposer une interface lisible, intuitive et adaptée aux différents appareils.

## Installation et lancement

### Prérequis

- Un navigateur web moderne.
- Git.
- Visual Studio Code.
- L'extension Live Server ou un serveur HTTP local équivalent.
- Une connexion Internet pour les CDN et les API externes.

### 1. Cloner le dépôt

```bash
git clone -b develop https://github.com/Choubriaya/FloraDesk.git
```

### 2. Accéder au dossier du projet

```bash
cd FloraDesk
```

### 3. Ouvrir le projet

```bash
code .
```

### 4. Lancer l'application

1. Ouvrir le fichier `index.html` dans Visual Studio Code.
2. Faire un clic droit sur le fichier.
3. Sélectionner **Open with Live Server**.
4. Accéder à l'application depuis le navigateur.

L'utilisation d'un serveur HTTP local est recommandée, car le projet utilise les modules JavaScript ES6 et Axios pour charger les données JSON.

Aucune installation de dépendances avec npm ni configuration de base de données n'est nécessaire.

## Gestion du projet

Git et GitHub permettent de gérer les versions du code source et de suivre l'évolution du projet.

Le développement de l'application est disponible sur la branche `develop`.

### Tableau Jira

[Consulter le tableau Jira](TON_LIEN_JIRA)

![Tableau Jira FloraDesk](./screenshots/jira.png)

## Limites actuelles

- Les modifications de l'inventaire sont conservées uniquement en mémoire pendant la session.
- Le rechargement de la page restaure les données initiales du fichier JSON.
- L'application ne dispose pas de base de données distante.
- Les bibliothèques externes et les services météorologiques nécessitent une connexion Internet.
- La génération des identifiants repose sur le nombre de références présentes dans le tableau.

## Perspectives d'amélioration

- Mise en place de la persistance des données avec `localStorage`.
- Génération d'identifiants uniques avec `crypto.randomUUID()`.
- Sauvegarde de la dernière ville recherchée.
- Renforcement de la gestion des erreurs réseau.
- Affichage d'un message lorsque la recherche ne retourne aucun résultat.
- Ajout d'un badge de stock critique sur les cartes.
- Intégration d'un backend et d'une base de données.
- Gestion des ventes et des mouvements de stock.
- Planification de l'arrosage.
- Exportation de l'inventaire au format CSV.

## Auteur

**AYA_CHOUBRI**

Apprenante en Développement Web et Web Mobile — YouCode.

[![GitHub](https://img.shields.io/badge/GitHub-Choubriaya-181717?style=for-the-badge&logo=github)](https://github.com/Choubriaya)

---