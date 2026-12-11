# Portfolio — React

Mon portfolio de développeuse web, en React. C'est la deuxième version : la première, en Angular, est conservée dans [Portfolio-Angular](https://github.com/sigmundmonchien-web/Portfolio-Angular).

Les projets et les compétences ne sont pas écrits dans le code : ils viennent de l'API de mon back-end PHP, [Portfolio-MVC](https://github.com/sigmundmonchien-web/Portfolio-MVC), où je les gère depuis une interface d'administration.

> Développé avec l'aide de Claude (Anthropic), un assistant IA utilisé pour proposer du code, le relire et rédiger les commentaires qui expliquent son fonctionnement.

![Page d'accueil](docs/accueil.jpg)

| Projets | Sur téléphone |
| --- | --- |
| ![Section projets](docs/projets.jpg) | ![Accueil sur téléphone](docs/mobile.jpg) |

## Ce que fait le site

- Une seule page en cinq sections : accueil, à propos, compétences, projets, contact
- Site en français et en anglais : la langue du navigateur est détectée, le choix est retenu, et l'API renvoie les textes dans la langue demandée
- Formulaire de contact validé côté client, envoyé à l'API (qui revalide tout côté serveur)
- Messages clairs quand l'API est lente, vide ou injoignable
- Accessibilité : navigation au clavier, focus visible, textes alternatifs, animations coupées quand le système demande moins de mouvement

## Stack

- React 19, Vite
- CSS Modules, variables CSS pour les couleurs et la typographie
- Pas de bibliothèque pour l'état, les traductions ou les appels HTTP : `fetch`, un contexte React et un petit hook suffisent pour un site de cette taille
- WebGL pour le halo qui suit la souris dans l'accueil (un seul shader, sans three.js)

## Lancer le projet

Il faut l'API [Portfolio-MVC](https://github.com/sigmundmonchien-web/Portfolio-MVC) lancée à côté (voir son README) :

```bash
# dans le dossier Portfolio-MVC
php -S localhost:8000 -t public
```

Puis, dans ce dossier :

```bash
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:5173/. L'adresse de l'API se règle dans `.env.development` (en local) et `.env.production` (en ligne).

En ligne : [suzonalberty.com](https://suzonalberty.com), avec l'API sur `api.suzonalberty.com`.

## Organisation du code

```
src/
├── api/          client.js : appels à l'API et gestion des erreurs
│                 useApiData.js : hook de chargement (données, chargement, erreur)
├── i18n/         textes FR/EN et contexte de langue
├── components/   éléments réutilisés : Navbar, Footer, TagList, Typewriter, MouseRipple
├── sections/     une section de la page par dossier (Hero, About, Skills, Work, Contact)
└── index.css     couleurs, typographie et styles communs
```

## Choix techniques

- **Le contenu vient de l'API, le texte fixe vient du code.** Ce qui change souvent (projets, compétences) se modifie dans l'admin sans redéployer le site. Les textes de l'interface sont dans `src/i18n/translations.js`.
- **CSS Modules** plutôt qu'une feuille globale : chaque section a ses styles, sans risque de collision de noms. Un piège rencontré : les sélecteurs `#id` sont aussi renommés par les modules, ce qui cassait le menu mobile. Il est maintenant piloté par l'état React.
- **Le halo à la souris ne tourne que quand on s'en sert** : l'animation démarre quand la souris entre dans l'accueil et s'arrête quand elle sort. Rien sur écran tactile.
