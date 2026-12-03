# Implementation notes

## Purpose and supplied context

This is a compact conversation aid for a discussion with Phillip Sink and an account team, not a marketing page, product proposal, or representation of an approved Morgan Stanley implementation. The supplied pipeline status is **Engaged**. No partner feedback, validated operational problem, internal system details, or integration permissions were supplied. This account context is documentation only and is not rendered in the interface.

Evidence categories must not be collapsed:

| Category | Treatment |
| --- | --- |
| Supplied public-research themes, pending verification | Integrated-firm strategy, enterprise AI, technology investment, capital discipline. Selected public statements were checked below; broad themes do not validate an operational opportunity. “Capital discipline” remains an interpretation, not a verified operational claim. |
| Existing AI overlap reported in the supplied research | AI @ Morgan Stanley Assistant, Debrief, AskResearchGPT. Official launch pages substantiate their broad described scopes, not their current limits or unmet demand. None of these demos replaces them. |
| Unknown | Current operational platforms, ownership, bottlenecks, review processes and unmet demand. No operational gap is asserted. |
| Hypotheses | All three demonstrated opportunities. No workflow is partner-selected or approved. |
| Missing context | Opportunity text was truncated. Asset-transfer exception support is described; AI-release evidence assembly appears in an outreach draft; no third selected concept is recoverable. |

## Concept assumptions

**Transfer exceptions:** grounded in the supplied hypothesis only. The demonstration compares a small structured packet against fictional rules and proposes a local clarification draft. It cannot move assets, submit a transfer or contact a client. Every case, including a complete packet, ends at **Operations review required**.

**AI-release evidence:** a bounded interpretation of the truncated outreach concept, not a validated requirement. Assume existing model-card, evaluation-report and privacy-review artifacts can be represented as local synthetic records. The demo compares version strings, a fictional grounding threshold and artifact presence. It does not run evaluations, certify compliance, determine privacy sufficiency or approve a release. Sign-off always remains pending and human-owned. Terminal boundary: **Release reviewer decision required**. An absent privacy artifact is a deliberately incomplete synthetic fixture, not a discovered Morgan Stanley condition.

**Research handoff:** an explicitly provisional third concept invented for comparison because no third selection is recoverable. Assume an internal recipient role, requested topics, linked excerpts and a small version catalog. This checks downstream handoff completeness, not research generation, investment recommendations or client communications. Terminal boundary: **Analyst review required**. AskResearchGPT may already cover research retrieval, summaries, citations and editable draft workflows; the official release describes these. Whether a downstream completeness gap exists is unknown. Discover overlap before considering a test.

## Research method and limitations

Checked **2026-12-03** before visual styling. Started with the official Morgan Stanley homepage, retrieved the supplied links, inspected HTML/content separately from metadata, and extracted the specified PDF pages locally with macOS PDFKit. No private system or authenticated research access was used.

Every supplied URL initially had **Not independently verified** status. The register in `src/data/researchReferences.ts` updates only the scope actually checked, distinguishing accessibility, publication date and relevant statements. An accessible URL is not proof of a supplied claim. The 2026 materials were unverified until inspected; their observed dates are not future-dated relative to this check. No financial figures, adoption percentages or performance claims are displayed or needed.

### Supplied references (verbatim)

1. 2026 SHAREHOLDER LETTER — page 2: https://www.morganstanley.com/content/dam/msdotcom/en/about-us-2026ams/2026_Shareholder_Letter.pdf?utm_source=openai#page=2
2. 3Q26 MS Earnings Release: https://www.morganstanley.com/about-us-ir/shareholder/3q2026.pdf?utm_source=openai#page=1
3. SEC filing — supplied title: ms-20251231: https://www.sec.gov/Archives/edgar/data/895421/000089542126000086/ms-20251231.htm?utm_source=openai
4. 2026 SHAREHOLDER LETTER — page 7: https://www.morganstanley.com/content/dam/msdotcom/en/about-us-2026ams/2026_Shareholder_Letter.pdf?utm_source=openai#page=7
5. Launch of AI @ Morgan Stanley Debrief: https://www.morganstanley.com/press-releases/ai-at-morgan-stanley-debrief-launch?trk=article-ssr-frontend-pulse_x-social-details_comments-action_comment-text&utm_source=openai
6. Morgan Stanley Research Announces AskResearchGPT: https://www.morganstanley.com/press-releases/morgan-stanley-research-announces-askresearchgpt?utm_source=openai
7. Morgan Stanley uses AI evals to shape the future of financial services — OpenAI: https://openai.com/index/morgan-stanley/?utm_source=openai

| Reference | Accessibility | Publication date assessment | Relevant statement check |
| --- | --- | --- | --- |
| Shareholder letter p. 2 | HTTP 200; readable PDF | Inspected pages show 2026 but no publication day. PDF creation March 31, 2026 and HTTP last-modified April 2, 2026 are metadata, not verified publication dates. | Page 2 discusses execution across the Integrated Firm and its strategic pillars. No financial numbers reused. |
| 3Q26 earnings p. 1 | HTTP 200; readable PDF | October 14, 2026 printed in release. PDF creation October 13 and HTTP modification October 14 are separate metadata. | Integrated Firm and continued investment are discussed. No independent financial audit; no performance claim reused. |
| SEC filing | Fetch returned HTTP 403 | Not independently verified | Not independently verified. No claim based on this link. |
| Shareholder letter p. 7 | HTTP 200; page 7 separately inspected | Same date limitations as p. 2 | Technology investment and enterprise AI priority are explicit; capital strength is discussed. These do not establish operational demand. |
| Debrief launch | Official HTML readable | June 26, 2024 visible on page | Describes consent-based meeting notes, action items, an advisor-editable email and saved notes. Also describes Assistant as advisors' access to firm intellectual capital. No adoption or efficiency figures reused. |
| AskResearchGPT launch | Official HTML readable | October 23, 2024 visible on page. November 11, 2024 is recirculation/modified metadata, not original publication. | Research retrieval, insights, summaries, linked citations and an editable email-draft workflow for Investment Banking, Sales & Trading and Research. Current scope/limits not investigated. |
| OpenAI case study | Web-fetch readable; separate raw HTML metadata request returned 403 | Not independently verified; inspected text exposes no publication date | Vendor account discusses evaluations, Assistant retrieval and Debrief. This is vendor reporting, not independent assurance. No reported metrics reused. |

### Additional official links checked

- Homepage: https://www.morganstanley.com — accessible, undated; describes integrated capabilities and technology/AI investment. A changing homepage, not operational evidence.
- Website base CSS: https://www.morganstanley.com/etc.clientlibs/msdotcomr5/clientlibs/clientlib-base.min.b0b2112ba81a2593cc470d4fbd87983f.css — accessible and inspected. Asset hash may change later.

### Color provenance

All selected core palette values are **exact observed website CSS values** from the light theme in the linked stylesheet, checked 2026-12-03. They are **not claimed to be official brand standards**. Semantic roles in this demonstration are our mapping of observed tokens. No logo, custom font, stock imagery or remote assets are used.

| Demo token | Value | Observed source token/context | Status |
| --- | --- | --- | --- |
| Primary accent | `#2075cc` | `--ms-color-bg-button-primary-default` | Exact observed value |
| Secondary accent | `#003061` | `--ms-color-bg-ui-selected` / active | Exact observed value |
| Surface | `#ffffff` | `--ms-color-bg-primary: #fff` | Exact equivalent expansion |
| Canvas | `#f2f3f5` | `--ms-color-bg-secondary` | Exact observed value |
| Primary text | `#00080f` | `--ms-color-foreground-primary` | Exact observed value |
| Muted text | `#545663` | `--ms-color-foreground-tertiary` | Exact observed value |
| Border | `#cdd1d7` | `--ms-color-border-subtle` | Exact observed value |
| Soft border | `#e7e7ea` | Observed among website color declarations | Exact value; demo semantic mapping |
| Subtle surface | `#f9f9fa` | Observed among website color declarations | Exact value; demo semantic mapping |
| Warning text/background | `#8a4b0b` / `#fff8ed` | Demo-specific accessible semantic colors | Not a brand observation |
| Evidence surface/border | `#f0f6fc` / `#d7e6f5` | Demo-specific pale blue companions | Approximations, not a brand observation |

Accents are limited to active navigation, primary actions, progress and evidence highlights. Failed and missing states use different icons and text, not color alone. Passing states stay neutral. Palette verification succeeded; the supplied provisional palette was therefore replaced rather than presented as official.

## Data, processing and review boundaries

- Fixed case date `2026-02-20`, explicit recorded timestamps, stable case/evidence/rule IDs. No randomness, current-time computations or actual customer identities/account numbers.
- Discriminated `TransferCase`, `AIReleaseCase`, `ResearchHandoffCase` types with workflow-specific fields. Fixture builders derive visible evidence fields from the same structured inputs used by evaluators.
- The three pure evaluators compare actual fixture fields, return findings linked to applicable requirements and available supporting records, and populate next-action templates. Expected results exist only in tests.
- Absent evidence requirements are separate from `Evidence`. A missing privacy review or statement has no invented ID, document, link or fallback content. Unsigned instructions are existing records but do not satisfy the signed-instruction requirement.
- Transfer registration equality trims outer whitespace and normalizes case; it does not change internal words/spacing. Statement ages use UTC-midnight calendar dates, with an inclusive 90-day window and future dates failing.
- `0.95` is explicitly a **Demo threshold**, not a Morgan Stanley standard. Reviewer sign-off is never calculated as passing.
- The research catalog contains `NOTE-04-v1` and current `NOTE-07-v2`; `NOTE-07-v1` is deliberately superseded. Excerpts are labeled synthetic; topic checks require an actual linked excerpt.
- `deriveVisibleState` makes checks pending before stage three, exposes evidence links at stage four, and drafts at stage five. Stepping backward removes later-stage output. An underlying completed evaluation is never mutated.
- One reducer owns all UI state; one effect owns a cleaned-up 1.8-second timeout. Manual moves, evidence inspection, overlays, case/workflow changes and reset pause playback. Human review stops playback, Replay restarts it, and dialogs never auto-resume.
- Dialog opening preserves workflow/case/stage/evidence state; closing preserves it except playback remains paused. Native `<dialog>` provides modal background inertness and Escape dismissal, with an explicit Tab/Shift+Tab loop to contain focus. Trigger focus is captured before focusing the close button and restored on cleanup. Native dialog behavior is browser-checked, not claimed from the jsdom polyfill.
- Desktop uses fixed shell height and internal panel scrolling; the human boundary remains outside the findings scroller. Tablet/mobile/short landscape uses document scrolling. All switching and playback controls remain above the frame.
- Public research lives only in the separate reference register and Sources dialog, never in synthetic `Evidence[]`. Sources are not fetched by the app.

## Deployment boundary

This folder was requested to be initialized and pushed as a public Git repository. GitHub does not support spaces in repository names, so the equivalent `Morgan-Stanley` name is used. Deployment tooling is supplied; a push is not itself proof of a deployed site. Repository Pages must use **GitHub Actions**. No external credentials, paid services, history routing or custom server rewrites are necessary. Local development/build/subpath verification instructions are in the README.

## Verification and execution limitations

- `npm ci` verified against the committed npm lockfile.
- Vitest/React Testing Library: 53 evaluator, reducer and interaction checks, including Strict Mode timer cleanup and reversed stage visibility.
- Production build: TypeScript checks followed by Vite output using relative asset paths.
- Playwright: eight headless Chromium checks against production output mounted at `/Morgan-Stanley/`. All six stages in all three tabs fit without document scrolling or horizontal overflow at 1366 × 768 and 1440 × 900; review boundaries stay in the viewport. The final discussion cue is brought into view by scrolling only the center panel.
- Smaller viewports checked: 360 × 780, 390 × 844, 768 × 1024 and short landscape 844 × 390. No horizontal overflow, working discovery, human review and reduced-motion styles.
- Real-browser checks cover arrow-key tabs, native Escape dismissal, Tab/Shift+Tab containment, trigger focus restoration, preserved case/evidence/stage state, and no resumed playback after dialog dismissal.
- Calculated contrast ratios: primary action white-on-blue 4.69:1; muted text on canvas 6.55:1; warning text on warning surface 6.44:1. Focus indicators and status text/icons remain explicit.
- Screenshots were captured, but image input is unavailable to the assistant in this environment. No subjective screenshot review is claimed; geometry, rendered content and interactions were verified programmatically.

### Interactive browser connector assessment

**Installation:** Browser plugin and native host were present; the matching browser extension was not available to the connector.

**Connectivity:** No browser instance/runtime was connected, so live connector compatibility could not be verified. This did not prevent independent local headless Chromium testing.

**Next action:** Only if interactive connector use is desired, install or enable the matching GitHub Copilot extension at https://chromewebstore.google.com/detail/github-copilot/hblomdgalaelcilcdepgohfcogjiijhe and open Chrome/Edge. No installation/repair was performed automatically.

Actual GitHub Pages deployment was not enabled as part of the requested repository push. The [initial GitHub Actions run](https://github.com/Brandon-IBM/Morgan-Stanley/actions/runs/47161783798) passed `npm ci`, all unit/interaction tests, and the production build on Ubuntu/Node 24. It then failed at Configure Pages: “Get Pages site failed,” HTTP 404, because Pages is not enabled/configured for GitHub Actions. Upload and deployment were skipped. Select **GitHub Actions** in repository Pages settings, then rerun the workflow. No live deployment is claimed.
