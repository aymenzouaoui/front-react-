# Architecture du projet

## Structure des dossiers

```
src/
├── components/
│   ├── layout/       # En-tête, pied de page, structure de page
│   │   └── Header.tsx
│   ├── sections/     # Blocs de contenu réutilisables (hero, bandeaux, etc.)
│   │   └── HeroSection.tsx
│   └── ui/           # Composants UI génériques
│       └── ImageWithFallback.tsx
├── constants/        # Constantes applicatives (routes, config)
│   └── routes.ts
├── pages/            # Une page = un dossier avec index.tsx
│   ├── landing/      # Page d'accueil (landing)
│   │   └── index.tsx
│   └── home/         # Page home alternative
│       └── index.tsx
├── App.tsx
├── main.tsx
└── index.css
```

## Conventions

- **Imports** : utiliser l’alias `@/` pour tout ce qui est sous `src/` (ex. `@/components/ui/ImageWithFallback`).
- **Routes** : définies dans `src/constants/routes.ts` ; utiliser `ROUTES.LANDING`, `ROUTES.HOME` dans le routeur et les liens.
- **Pages** : un dossier par page avec un `index.tsx` qui exporte le composant par défaut.
- **Composants** :
  - `layout/` : structure globale (Header, Footer, Layout).
  - `sections/` : sections de page (HeroSection, bandeaux).
  - `ui/` : petits composants réutilisables (boutons, images, etc.).

## Routes

| Chemin   | Page        | Description        |
|----------|------------|--------------------|
| `/`      | LandingPage| Page d’accueil     |
| `/home`  | HomePage   | Page home alternative |
