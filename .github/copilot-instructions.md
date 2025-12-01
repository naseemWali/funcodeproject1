<!-- .github/copilot-instructions.md for funcodeproject1 -->
# Copilot / AI agent instructions — funcodeproject1

Purpose: Give AI coding agents the minimal, concrete context they need to be productive in this repo.

- **Project type & run**: This is a small React + Vite application located at `funcode1/funcode`.
  - Dev: `cd funcode1/funcode; npm install; npm run dev` (runs `vite`).
  - Build: `npm run build`. Preview with `npm run preview`.
  - Lint: `npm run lint` (ESLint configured at package-level).

- **High-level architecture**:
  - Frontend-only React app (no backend code present in repo).
  - Vite project with React entry at `src/main.jsx` → `App.jsx`.
  - UI uses Tailwind CSS classes in JSX (no CSS modules); assets are under `src/assets` and static files under `public/`.

- **Where to look first (key files/dirs)**:
  - `funcode1/funcode/package.json` — scripts, deps, and the `vite` override (`rolldown-vite@7.1.14`).
  - `funcode1/funcode/src/main.jsx` — app bootstrap.
  - `funcode1/funcode/src/App.jsx` — top-level state and how props flow to children.
  - `funcode1/funcode/src/Components/` — main UI components: `Navbar`, `Products`, `Cart`, `OrderSummary`, `Home`, `Banner`, `Whishlist`.
  - `funcode1/funcode/src/Components/Products/ProductList.js` — canonical product data shape used across components.

- **Data model & conventions (important)**:
  - Product objects use these discovered keys: `name`, `image`, `Price` (note capital P), `oldPrice`, `Quantity` (capital Q), `onSale`, `newArrival`, `category`.
    - Examples: `Products.jsx` and `Cart.jsx` reference `product.Price`, `product.oldPrice`, `product.Quantity`.
  - Many prop/state names are nonstandard (short/quirky): `clicky` (UI drawer state), `filtery` (search string), `addy` (cart array).
    - **Do not rename these globally** unless you update all usages. Search the repo first for occurrences.
  - Components are functional, default-exported, JSX files (`*.jsx` or `*.js` for lists).

- **Styling & UI patterns**:
  - Use Tailwind utility classes directly in JSX. Avoid moving styles into CSS modules unless migrating consistently.
  - Component layout often uses fixed-position drawers (see `Cart.jsx`) toggled via classes like `translate-x-full` / `translate-x-0`.

- **State & data flow**:
  - App-level state holds cart and UI toggles; children receive handlers as props (e.g., `addtocart`, `removeFromCart`, `incrementquantity`).
  - Filtering is implemented locally in `Products.jsx` by reading `ProductList` and filtering by category + search text.

- **Build/tooling caveats**:
  - `funcode1/funcode/package.json` contains an override mapping `vite` to `rolldown-vite@7.1.14`. Be careful when modifying Vite plugin behavior.
  - Tailwind-related dependencies appear in the root `package.json`; verify PostCSS/Tailwind config if adding CSS tooling.

- **When editing components**:
  - Preserve product field capitalization (`Price`, `Quantity`) or update all usages together.
  - Keep default exports and relative import paths (`../../Components/...`) consistent.
  - Follow existing file naming (camelCase components, `.jsx` extension for React components).

- **Common patterns to reuse**:
  - Filtering: `productList.filter(...)` logic in `Products.jsx` is canonical — reuse or centralize only if you update all consumers.
  - Cart controls: `FaPlus`/`FaMinus` handlers tied to `incrementquantity` / `decrementquantity` — keep handler contracts stable.

- **Testing & CI**:
  - There are no test scripts present. If adding tests, add corresponding NPM scripts and document them in `package.json`.

- **Search tips for agents**:
  - Search for unusual identifiers before refactors: `clicky|filtery|addy|Price|Quantity`.
  - Look at `ProductList.js` to understand canonical product shapes used by UI components.

If anything here is unclear or you'd like extra sections (e.g., contribution conventions, commit hooks, or a migration plan for renaming fields), tell me which parts to expand and I'll iterate.
