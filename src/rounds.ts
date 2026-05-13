import {
  INTERVIEW_QUESTIONS_TEMPLATE,
  WORK_SAMPLE_GUIDE_TEMPLATE,
  TECHNICAL_REVIEW_TEMPLATE,
  REFERENCE_CHECK_TEMPLATE,
} from "./content.js";

export type RoundId =
  | "ceo_screen"
  | "exec_panel"
  | "work_sample"
  | "technical_review"
  | "references"
  | "closing"
  | "jd";

const ROUNDS: Record<RoundId, { title: string; body: string }> = {
  jd: {
    title: "Job description content (Block 02)",
    body: `Five components. Use verbatim or adapt to your format — LinkedIn post, search firm brief, internal posting all carry the same substance in different envelopes.

**Mandate.** You own removing friction across IT, Human Capital, and Operations — the cross-functional space where AI compresses cost and unlocks capacity. You don't replace function heads; you push them to operate at the new ceiling.

**Authority.** You can convene any function head for review. You can call for workflow rebuilds. You can challenge headcount additions where AI substitution is possible. Disagreements with function heads escalate to the CEO.

**Reports to.** CEO direct. Peer to CTO, CHRO, COO, CFO — not subordinate to any of them.

**Comp.** Base at senior C-suite peer level. Executive equity grant. Variable comp structured around year-one movement on revenue per employee, cost per dollar of revenue, and decision latency.

**Year one.** Baseline the value KPIs in month one. Ship two visible workflow rebuilds by month six. Hire one technical PM as execution arm. Update the company hiring rubric to score for agency.`,
  },
  ceo_screen: {
    title: "Round 1: CEO screen (60 minutes)",
    body: `The CEO alone with the candidate. Test fit on the agency dimensions, baseline judgment, motivation for the role.

**Opening question (verbatim):**
"Why does this role exist in our company specifically?"

Their answer tells you whether they read the brief or read the brief and thought about it. Generic = they're pattern-matching against CAIO roles. Specific = they've considered why your company in particular needs this.

**What to test:**
- Initiative: have they expanded a mandate before, without being asked
- Verification: do they check their own claims or trust the resume
- Taste: can they name a project they shipped that they're still proud of, and why
- Question quality: do they ask questions that reframe what you're describing
- Feedback metabolism: name a recent mistake clearly, what they changed
- Ambiguity tolerance: how they operate without complete information

Use \`get_round\` for \`exec_panel\` and \`work_sample\` to prep what's next.

**Failure mode to avoid:** charisma alone. A candidate who passes Round 1 on warmth and good stories produces no signal at Round 2 — they eat your panel's time and the load-bearing work doesn't happen. If you finish Round 1 and can't list 3 specific things they did, that's a No.

— TEMPLATE: INTERVIEW QUESTIONS —
${INTERVIEW_QUESTIONS_TEMPLATE.trim()}`,
  },
  exec_panel: {
    title: "Round 2: Exec panel",
    body: `Part of Round 2 (which also contains the work sample and the technical review). Panel composition: CTO, CHRO, COO, CFO. Each panelist gets 25 minutes.

**Per-panelist time blocks:**
- 5 min: panelist's intro, what they want to test
- 15 min: behavioral questions on 2 agency dimensions
- 5 min: candidate's questions

**Each panelist scores against 2 of the 8 dimensions:**
- CTO: Verification, Taste
- CHRO: Feedback metabolism, Ownership
- COO: Initiative, Ambiguity tolerance
- CFO: Question quality, Scope expansion

After the candidate leaves, the panel debriefs for 30 minutes with the CEO. Each panelist shares scores and evidence. No one talks past the candidate's actual words — only what they said. If the panel can't quote specifics, the candidate didn't produce signal and the score is 1.

**Failure mode to avoid:** unstructured panel. Without dimension assignment, every panelist asks the same get-to-know-you questions and you get five Round 1s instead of a Round 2.`,
  },
  work_sample: {
    title: "Round 2: Work sample",
    body: `The load-bearing test. Pick a real, current, unresolved cross-functional problem from your company. Send it 48 hours before the interview. 60 minutes of candidate time.

**The strongest signal you will get on Taste, Question quality, and Feedback metabolism comes from this hour.** If the work sample is well-designed and the candidate's response is weak on these three, do not make the hire. No reference will compensate.

— TEMPLATE: WORK SAMPLE GUIDE —
${WORK_SAMPLE_GUIDE_TEMPLATE.trim()}`,
  },
  technical_review: {
    title: "Round 2: Technical review",
    body: `Run by the most technically credible person — CTO, VP Engineering, or staff engineer. Never the CEO. A non-technical interviewer produces no signal on production AI system architecture, scale reasoning, or buy-vs-build judgment.

This segment prevents the high-agency hire who can't actually ship.

— TEMPLATE: TECHNICAL REVIEW —
${TECHNICAL_REVIEW_TEMPLATE.trim()}`,
  },
  references: {
    title: "Reference checks",
    body: `Call the unlisted people. The listed references are managed; they will be positive. Unlisted = former peers, function heads the candidate worked across, direct reports who have left.

If unlisted references can't be found — the candidate's network is closed to the CEO, or the company won't permit calls — that itself is signal. Move on or escalate.

— TEMPLATE: REFERENCE CHECK QUESTIONS —
${REFERENCE_CHECK_TEMPLATE.trim()}`,
  },
  closing: {
    title: "Round 3: Closing conversation (90 minutes)",
    body: `CEO alone with the finalist. Negotiate the first-90-days mandate BEFORE the offer goes out.

**The mandate (write it down before the meeting; revise with the candidate during):**

**Days 1–30 — Baseline and orient.** Pull current numbers on the value KPIs. Meet every function head. Identify the 2–3 workflows running furthest below the ceiling. Hire the technical PM (internal reassignment preferred).

**Days 31–60 — Scope and start.** Pick the first workflow to rebuild — high volume, clear ownership, politically uncontested. Begin the rebuild. Update the hiring rubric with the agency dimensions. Brief the hiring panel.

**Days 61–90 — Ship and measure.** First workflow rebuild visibly compressed. Measurement infrastructure for the value KPIs in place. First quarterly review with the C-suite scheduled — the CAO presents what was built and what was learned.

**Day 90 success indicator.** At minimum: one workflow visibly compressed, measurement infrastructure live, technical PM in seat. If any are missing, the role is in trouble and the CEO needs to know why.

**Also surface in this meeting:**
- Their concerns about the mandate (where would they push back; what would they need)
- Reference contacts — including people the candidate didn't list (your network, theirs you haven't called)

The candidate's openness here is itself signal. A finalist who can't talk concretely about the mandate now won't be able to execute it day 1.

**Do not make the offer in this meeting.** Offer goes out after — once you've digested the mandate alignment and the unlisted reference calls.`,
  },
};

export function getRound(id: string): { title: string; body: string } | null {
  const trimmed = id.trim().toLowerCase().replace(/-/g, "_") as RoundId;
  return ROUNDS[trimmed] ?? null;
}

export function knownRoundIds(): RoundId[] {
  return Object.keys(ROUNDS) as RoundId[];
}
