# 08-journal-app

Diario personal con Firebase (auth y Firestore), Redux Toolkit y Material UI.

## Stack

- React 19.3.1
- TypeScript 6.0.3
- Vite 6.2.0
- Redux Toolkit 2.6.1
- React Router 7.3.0
- Firebase 11.5.0
- Material UI 6.4.8
- Jest 29.7.0

## Arquitectura

- UI → thunk → Firebase → slice → UI. `useCheckAuth` decide las rutas.

### Estructura

| Ruta | Contenido |
|---|---|
| `src/auth/` | Login/registro |
| `src/journal/` | Layout, vistas y componentes de notas |
| `src/store/` | Slices y thunks (auth, journal) |
| `src/firebase/` | Config y providers |
| `src/helpers/` | Subida a Cloudinary, carga de notas |
| `src/theme/` | Tema MUI |

## Puesta en marcha

```bash
yarn install
cp .env.template .env   # completar valores
yarn dev
```

### Variables de entorno

Definidas a partir de `.env.template`:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_DATABASE_URL`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

## Scripts

| Comando | Ejecuta |
|---|---|
| `yarn dev` | `vite` |
| `yarn build` | `tsc --noEmit && vite build` |
| `yarn typecheck` | `tsc --noEmit` |
| `yarn lint` | `eslint .` |
| `yarn preview` | `vite preview` |
| `yarn test` | `jest --watchAll` |

## Notas

- `.env.template` no incluye las variables `VITE_CLOUDINARY_*` que usa el código.
- Variables `VITE_*` van al bundle: no exponer `VITE_CLOUDINARY_API_SECRET` en producción.
