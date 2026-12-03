# Morgan Stanley Demo

A compact, static conversation aid using React, TypeScript, Vite and Tailwind CSS. Three hypothetical workflows share a source/case/findings workspace: transfer exceptions, AI-release evidence, and a provisional internal research handoff. All processing is deterministic, all records are synthetic, and every path ends at human review.

**Not an approved Morgan Stanley implementation, investment advice, or an integration proposal.** No APIs, credentials, remote document fetching, analytics, backend, or operational actions are used by the application. Public references are links only, separate from local synthetic evidence.

## Local development

Use Node.js 24 LTS (minimum 22.12) and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. The initial case is `TR-102`, paused at Load case. Inspect the two registration values, step through the six stages or use Play, and select linked evidence. Changing a case or workflow resets playback. Dialogs and evidence inspection pause it; closing a dialog never resumes it.

```bash
npm run test
npm run build
npm run preview
```

Tests use Vitest and React Testing Library. Build runs strict TypeScript checks before creating `dist`. Preview serves the production build; use the exact URL printed by Vite. No environment file is needed.

Optional headless browser checks cover desktop/mobile geometry, native dialog focus, keyboard navigation, evidence inspection, reduced motion and repository-subpath refresh:

```bash
npx playwright install chromium
npm run build
npm run test:browser
```

The browser runner starts and stops its own production preview server on port 4174.

## GitHub Pages

The folder name contains a space; GitHub repository names cannot. The public repository uses the equivalent hyphenated name **Morgan-Stanley**.

1. In the repository, open **Settings → Pages → Build and deployment → Source → GitHub Actions**.
2. Push to `main`, or run **Build and deploy Pages** from the Actions tab after choosing the source.
3. The workflow installs the lockfile, runs tests and the production build, configures Pages, uploads `dist`, and deploys using the official Pages actions and the `github-pages` environment.

No custom credentials or paid services are required. Actions uses its built-in token; only the deployment job receives `pages: write` and `id-token: write`. The source must be configured before `configure-pages` can succeed.

**Deployment is not claimed by this README.** A successful repository push is not proof of a live Pages deployment. Check the deployment job and its environment URL.

### Verify a repository subpath locally

`base: "./"` produces relative JS/CSS URLs. There is no history routing. To serve the production output mounted at a repository subpath:

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4174 --base /Morgan-Stanley/
```

Open that URL, refresh it, switch workflows, and inspect a source record. Stop the server with Ctrl+C. GitHub Pages URLs also require the repository path and trailing slash.

## Structure and boundaries

- `src/data/`: discriminated fixtures, synthetic checklists and a separate public-reference register.
- `src/domain/`: pure evaluators and reversible stage-derived state.
- `src/state/`: reducer and a single cleaned-up 1.8-second timeout.
- `src/components/`: shared command bar, three-panel workspace and native modal dialogs.
- `src/tests/`: all nine outcomes, comparison edges, reducer transitions and Strict Mode interactions.
- [Implementation notes](docs/implementation-notes.md): evidence discipline, research checks, observed palette, assumptions and limitations.
- [Two-minute presenter path](docs/demo-script.md).

Desktop panels scroll internally; tablet/mobile and short landscape screens allow document scrolling. Tabs support arrows, Home and End. Native modal dialogs provide focus containment and Escape dismissal, with focus restored to the trigger. Motion is nonessential and reduced-motion preferences disable transitions.
