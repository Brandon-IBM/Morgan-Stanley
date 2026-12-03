export interface ResearchReference {
  id: string;
  title: string;
  url: string;
  accessibility: string;
  publicationDate: string;
  verification: string;
}

export const researchCheckedAt = "2026-12-03";
export const researchReferences: ResearchReference[] = [
  {
    id: "PUBLIC-01", title: "2026 Shareholder Letter · page 2",
    url: "https://www.morganstanley.com/content/dam/msdotcom/en/about-us-2026ams/2026_Shareholder_Letter.pdf?utm_source=openai#page=2",
    accessibility: "Accessible · HTTP 200; PDF text inspected",
    publicationDate: "Publication day not stated on inspected pages. PDF created March 31, 2026; HTTP last-modified April 2, 2026. Neither is proof of publication date.",
    verification: "Page 2 discusses the Integrated Firm strategy. No financial figures are used in this demo.",
  },
  {
    id: "PUBLIC-02", title: "3Q26 MS Earnings Release",
    url: "https://www.morganstanley.com/about-us-ir/shareholder/3q2026.pdf?utm_source=openai#page=1",
    accessibility: "Accessible · HTTP 200; page 1 inspected",
    publicationDate: "October 14, 2026, printed on page 1; not future-dated relative to this check.",
    verification: "Page 1 discusses the Integrated Firm and continued investment. Financial and performance claims are not used or independently audited.",
  },
  {
    id: "PUBLIC-03", title: "SEC filing · supplied title: ms-20251231",
    url: "https://www.sec.gov/Archives/edgar/data/895421/000089542126000086/ms-20251231.htm?utm_source=openai",
    accessibility: "Unavailable to this check · HTTP 403",
    publicationDate: "Not independently verified.",
    verification: "Not independently verified. No claims are based on this filing.",
  },
  {
    id: "PUBLIC-04", title: "2026 Shareholder Letter · page 7",
    url: "https://www.morganstanley.com/content/dam/msdotcom/en/about-us-2026ams/2026_Shareholder_Letter.pdf?utm_source=openai#page=7",
    accessibility: "Accessible · HTTP 200; PDF page 7 inspected separately",
    publicationDate: "Publication day not stated on inspected pages; see page 2 reference for metadata limitations.",
    verification: "Page 7 discusses technology investment, enterprise AI, and capital strength. This supports broad themes, not an operational need.",
  },
  {
    id: "PUBLIC-05", title: "Launch of AI @ Morgan Stanley Debrief",
    url: "https://www.morganstanley.com/press-releases/ai-at-morgan-stanley-debrief-launch?trk=article-ssr-frontend-pulse_x-social-details_comments-action_comment-text&utm_source=openai",
    accessibility: "Accessible · official page content inspected",
    publicationDate: "June 26, 2024, visible page date.",
    verification: "Describes consent-based meeting notes, action items, advisor-editable follow-up drafts and saved notes. Also describes Assistant as access to firm intellectual capital for financial advisors.",
  },
  {
    id: "PUBLIC-06", title: "Morgan Stanley Research Announces AskResearchGPT",
    url: "https://www.morganstanley.com/press-releases/morgan-stanley-research-announces-askresearchgpt?utm_source=openai",
    accessibility: "Accessible · official page content inspected",
    publicationDate: "October 23, 2024, visible page date. Recirculation metadata is November 11, 2024, not the original date.",
    verification: "Describes research retrieval, insights, summaries, citations and editable email drafts for Investment Banking, Sales & Trading and Research. Existing downstream overlap may be substantial.",
  },
  {
    id: "PUBLIC-07", title: "Morgan Stanley uses AI evals · OpenAI",
    url: "https://openai.com/index/morgan-stanley/?utm_source=openai",
    accessibility: "Readable through web fetch; separate raw metadata request returned HTTP 403",
    publicationDate: "Not independently verified; no publication date exposed in the inspected text.",
    verification: "Vendor account describes evaluations, Assistant retrieval and Debrief. Not independent assurance; no adoption or performance claims are used.",
  },
];

export const officialWebsite = {
  title: "Morgan Stanley · official website",
  url: "https://www.morganstanley.com",
  verification: "Homepage accessible; supports broad integrated-capabilities and technology-investment themes. Undated, changing page.",
};

export const officialStylesheet = "https://www.morganstanley.com/etc.clientlibs/msdotcomr5/clientlibs/clientlib-base.min.b0b2112ba81a2593cc470d4fbd87983f.css";

export const workflowAssumptions = [
  { title: "Transfer exceptions", text: "A hypothesis: compare a transfer packet and propose clarification. No validated bottleneck, integration, or permission to act is assumed." },
  { title: "AI-release evidence", text: "A bounded interpretation of truncated outreach: assemble existing artifacts for review, not evaluate models or approve releases. Not a selected or approved requirement." },
  { title: "Research handoff · provisional", text: "An invented third concept for comparison: downstream internal handoff completeness only. AskResearchGPT already covers retrieval, summaries and draft workflows; whether any gap exists is unknown." },
];
