# Rick and Morty Explorer

A small React application built as part of the bootcamp technical task. The app integrates with the [Rick and Morty API](https://rickandmortyapi.com/documentation/) to let you browse the character catalog, search by name, and inspect character details including the episodes they appear in.

## Features

- Characters page with instant search (debounced) and pagination.
- Character detail page with profile information, status, and episode list.
- Responsive layout with lightweight styling—works great on mobile or desktop.

## Getting Started

```bash
npm install
npm start
```

Visit `http://localhost:3000` once the dev server starts. The app fetches live data directly from the public API, so no additional configuration is required.

## Available Scripts

- `npm start` – run the development server with hot reload.
- `npm test` – execute the default CRA test runner.
- `npm run build` – create a production-ready build in the `build` directory.

## Tech Notes

- Built with React 19 and React Router 7.
- Networking uses the browser `fetch` API; see `src/api/rickAndMorty.js`.
- UI is composed of a lightweight component/page structure under `src/pages` and `src/components`.
