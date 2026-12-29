# Budget Planner: website

Shared budget for a family or a group: wallets, categories with priorities, income and expense records, budgets,
saving goals, invite links and access rights. Server: [budget-planner-backend](https://github.com/Pocten/budget-planner-backend).

React 19, Material UI, Vite.

## Run

Start the server first (see its README), then:

```bash
npm install
npm run dev
```

The site opens on http://localhost:3000 and talks to the server on http://localhost:8081/api.
A server somewhere else: `VITE_API_URL=https://example.com/api npm run build` (on Vercel add `VITE_API_URL` in the project settings).

## Test

```bash
npm test
npm run build
```

Newer library versions arrive as Dependabot pull requests once a month and are merged when the build passes.
