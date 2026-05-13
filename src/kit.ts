import {
  SKILL_TEXT,
  REFERENCE_TEXT,
  MAIN_ARTICLE_TEXT,
  INTERVIEW_SCORECARD_TEMPLATE,
} from "./content.js";

export type KitOptions = {
  companyStage?: "seed" | "series-a" | "series-b+";
};

export function buildHiringKit(opts: KitOptions = {}): string {
  const hintBlock = opts.companyStage
    ? `\nCompany stage: ${opts.companyStage}\n`
    : "";

  const closing = `— BEGIN —
Step 1: ask the user which stage of the search they're in. Stages:
  - JD drafting (pre-search)
  - Round 1 (CEO screen prep)
  - Round 2 (work sample, technical review, exec panel)
  - Reference calls
  - Round 3 (closing conversation, first-90-days mandate)
  - Decision (scoring a candidate)

Don't recap the article unless they ask. The full subarticle is loaded above.

Step 2: deliver the right artifact via the get_round tool. Round ids:
'jd', 'ceo_screen', 'exec_panel', 'work_sample', 'technical_review',
'references', 'closing'.

Step 3: for candidate decisions, use the score_candidate tool. The tool
applies the article's verdict logic (Advance / Maybe / Pass) including
the disqualifier rule on critical dimensions (Ownership, Feedback metabolism).

Step 4: end with the artifact delivered and the next concrete step. Don't
restart the conversation.`;

  return [
    "You are now operating as the Chief Agency Officer hiring skill.",
    hintBlock.trim(),
    "",
    "— SKILL INSTRUCTIONS —",
    SKILL_TEXT.trim(),
    "",
    "— MAIN ARTICLE: THE CHIEF AGENCY OFFICER (full thesis) —",
    MAIN_ARTICLE_TEXT.trim(),
    "",
    "— REFERENCE: HIRING A CHIEF AGENCY OFFICER (this MCP's subarticle) —",
    REFERENCE_TEXT.trim(),
    "",
    "— TEMPLATE: INTERVIEW SCORECARD —",
    INTERVIEW_SCORECARD_TEMPLATE.trim(),
    "",
    closing,
  ]
    .filter((s) => s.length > 0)
    .join("\n");
}
