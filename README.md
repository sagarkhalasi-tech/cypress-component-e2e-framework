# cypress-component-e2e-framework

[![CI](https://github.com/sagarkhalasi-tech/cypress-component-e2e-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/sagarkhalasi-tech/cypress-component-e2e-framework/actions/workflows/ci.yml)

A complete **Cypress** test framework for a small **React shop** that runs on your own computer.
No internet and no outside website are needed.

It shows how to test one app in four ways: **component tests**, **end-to-end (E2E) tests**,
**API tests** and **accessibility tests**.

| Test type | Count | Where | What it checks |
| --- | --- | --- | --- |
| Component | 46 | `cypress/component` | One React component alone, with props, events and stubs |
| E2E (UI) | 27 | `cypress/e2e/ui` | Real browser flows: login, products, cart, checkout |
| API | 17 | `cypress/e2e/api` | The mock API with `cy.request` |
| Accessibility | 6 pages + 4 components | `cypress/e2e/a11y`, `cypress/component/a11y.cy.tsx` | Problems found by axe |

Total: **96 tests**.

## The demo app

- **Login** with `qa@example.com` / `Password123!`
- **Products** list with search and sold-out items
- **Cart** with quantity, remove and total
- **Checkout** with a form and an order confirmation
- A small **mock API** in `server/` (Express). It has login, products and orders.

## Quick start

You need Node.js 22 or newer.

```bash
npm ci                    # install
npm run start             # build the app and open http://localhost:3001

npm run test:component    # component tests
npm run test:e2e          # UI E2E tests (starts the app by itself)
npm run test:api          # API tests
npm run test:a11y         # accessibility tests
npm run test:smoke        # only tests tagged @smoke
npm run test:all          # everything
npm run cy:open           # open the Cypress app to run tests by hand
```

`npm run test:e2e` builds the app, starts it, waits until `/api/health` is ready,
runs Cypress, then stops the app. This is done by `start-server-and-test`.

## Diagram 1: Framework architecture

```mermaid
flowchart LR
    subgraph Repo
        subgraph App["Demo shop"]
            UI["React app (src)"]
            API["Mock API (server)"]
            UI -->|"fetch /api"| API
        end
        subgraph Cypress["Cypress framework"]
            CFG["cypress.config.ts + config/*.json"]
            SUP["support: custom commands, axe helper"]
            PO["pages: page objects"]
            FIX["fixtures: JSON test data"]
            CT["component tests"]
            E2E["E2E + API + a11y tests"]
        end
    end
    CFG --> CT
    CFG --> E2E
    SUP --> CT
    SUP --> E2E
    PO --> E2E
    FIX --> E2E
    CT -->|"cy.mount + cy.intercept stubs"| UI
    E2E -->|"browser on localhost:3001"| UI
    E2E -->|"cy.request"| API
    CT & E2E --> REP["Mochawesome HTML report, screenshots, videos"]
```

## Diagram 2: Component test vs E2E test

```mermaid
flowchart TB
    subgraph Component["Component test (fast, small)"]
        C1["cy.mount(Component)"] --> C2["Give props and stubs"]
        C2 --> C3["Click and type"]
        C3 --> C4["Check screen and stub calls"]
    end
    subgraph E2E["E2E test (real flow, slower)"]
        E1["Start the app on localhost:3001"] --> E2["cy.visit page"]
        E2 --> E3["Use page objects and custom commands"]
        E3 --> E4["Real API or cy.intercept stub"]
        E4 --> E5["Check page, network and API data"]
    end
    Component -. "finds UI bugs early" .-> Result["Quality signal"]
    E2E -. "finds integration bugs" .-> Result
```

Use component tests for many small cases (errors, empty states, disabled buttons).
Use E2E tests for the important user journeys.

## Diagram 3: CI flow

```mermaid
flowchart LR
    PR["Pull request or push to main"] --> Q["quality: lint, typecheck, build"]
    Q --> S["smoke: tests tagged @smoke"]
    Q --> CP["component tests"]
    S --> E["e2e + api + a11y tests"]
    CP --> ST["CI status"]
    E --> ST
    S --> A["Artifacts: HTML report, screenshots, videos"]
    CP --> A
    E --> A
```

After each run, open the run page on GitHub and download the **artifacts**
(`*-report-and-media`). Open `index.html` inside to see the Mochawesome report.

## Features

- **Component tests**: `cy.mount`, props, events, states, `cy.stub`, `cy.spy`
- **Network stubbing**: `cy.intercept` for fixtures, errors (500, 409) and slow replies
- **Custom commands**: `cy.dataCy`, `cy.login` (uses `cy.session`), `cy.visitWithCart`, `cy.resetApi`
- **Page objects**: `LoginPage`, `ProductsPage`, `CartPage`, `CheckoutPage`
- **Fixtures**: users, products and customer data in JSON
- **API tests**: `cy.request` for status, body, schema and error cases
- **Accessibility**: `cypress-axe` fails on serious and critical problems
- **Tags**: `@cypress/grep`, for example `npm run test:smoke`
- **Retries**: 1 to 2 retries in run mode, none in open mode
- **Reports**: Mochawesome HTML report with screenshots inside, plus videos
- **Lint and typecheck**: ESLint and TypeScript for the app and the tests

## Tags

| Tag | Meaning |
| --- | --- |
| `@smoke` | Quick check of the most important things |
| `@regression` | Full regression set |
| `@critical` | Business critical flow |
| `@e2e`, `@api`, `@component`, `@a11y` | Test type |

Run any tag: `npx cypress run --e2e --expose grepTags=@critical`
(start the app first with `npm run build && npm run serve`).

## Environments

Settings live in `cypress/config/local.json`, `ci.json` and `staging.json`
(base URL, API URL, retries). Choose one with `CYPRESS_ENV`:

```bash
CYPRESS_ENV=ci npm run test:all
```

## Folder structure

```text
.
├── .github/workflows/ci.yml     # CI pipeline
├── cypress.config.ts            # Cypress config (e2e + component, reports, grep)
├── cypress/
│   ├── component/               # component tests (*.cy.tsx)
│   ├── e2e/
│   │   ├── ui/                  # UI E2E tests
│   │   ├── api/                 # API tests with cy.request
│   │   └── a11y/                # accessibility tests
│   ├── pages/                   # page objects
│   ├── fixtures/                # JSON test data
│   ├── config/                  # local, ci, staging settings
│   └── support/                 # custom commands, axe helper, setup files
├── server/                      # mock API (Express)
├── src/                         # React demo shop
│   ├── components/
│   ├── pages/
│   ├── state/
│   └── api/
└── package.json
```

## Good to know

- The mock API keeps data in memory. `POST /api/reset` clears orders, and every E2E test calls it first.
- Reports go to `cypress/reports/e2e` and `cypress/reports/component`. Run `npm run clean` to delete them.
- The tests found two real bugs while this repo was built: the checkout redirected to the cart after an order,
  and the product button label did not match its visible text. Both are fixed.

## Author

Sagar Khalasi, QE Consultant / Sr. Staff SDET.
