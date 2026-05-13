// Candidate scoring. Deterministic logic per the interview-scorecard rubric.
// Source: content/templates/interview-scorecard.md

export type DimensionScore = 1 | 2 | 3;

export type CandidateScores = {
  initiative: DimensionScore;
  verification: DimensionScore;
  taste: DimensionScore;
  question_quality: DimensionScore;
  feedback_metabolism: DimensionScore;
  ambiguity_tolerance: DimensionScore;
  ownership: DimensionScore;
  scope_expansion: DimensionScore;
};

export type Verdict = {
  band: "advance" | "maybe" | "pass";
  headline: string;
  rationale: string;
  strong_count: number;
  weak_count: number;
  disqualifying_weakness: string | null;
};

// "Disqualifying weakness" = a score of 1 on a critical dimension.
// The scorecard names: Ownership and Feedback metabolism as critical disqualifiers
// (consistent with the agency-rubric.docx logic for the IC hiring side).
const CRITICAL_DIMENSIONS: (keyof CandidateScores)[] = [
  "ownership",
  "feedback_metabolism",
];

export function scoreCandidate(scores: CandidateScores): Verdict {
  const dims = Object.entries(scores) as [keyof CandidateScores, DimensionScore][];
  const strong = dims.filter(([, s]) => s === 3).length;
  const weak = dims.filter(([, s]) => s === 1).length;

  // Find any disqualifying critical-dimension weakness
  const dqDim = CRITICAL_DIMENSIONS.find((d) => scores[d] === 1);
  const dq = dqDim ? prettyDim(dqDim) : null;

  if (dq) {
    return {
      band: "pass",
      headline: "PASS — disqualifying weakness.",
      rationale: `Candidate scored 1 on ${dq}, a critical dimension. The scorecard rule: any disqualifying weakness on a critical dimension blocks Advance regardless of other scores.`,
      strong_count: strong,
      weak_count: weak,
      disqualifying_weakness: dq,
    };
  }

  if (strong >= 6) {
    return {
      band: "advance",
      headline: "ADVANCE.",
      rationale: `Strong on ${strong}/8 dimensions, no disqualifying weakness. The scorecard rule: Advance requires strong on at least 6/8 with no disqualifying weakness on a critical dimension.`,
      strong_count: strong,
      weak_count: weak,
      disqualifying_weakness: null,
    };
  }

  if (strong >= 4) {
    return {
      band: "maybe",
      headline: "MAYBE — discuss with the panel before deciding.",
      rationale: `Strong on ${strong}/8 dimensions. Per the scorecard, Maybe candidates get a panel debrief and may need a re-interview on the weakest dimension before a decision.`,
      strong_count: strong,
      weak_count: weak,
      disqualifying_weakness: null,
    };
  }

  return {
    band: "pass",
    headline: "PASS — fewer than 4 strong dimensions.",
    rationale: `Strong on only ${strong}/8 dimensions. The scorecard rule: fewer than 4 strong is a pass.`,
    strong_count: strong,
    weak_count: weak,
    disqualifying_weakness: null,
  };
}

function prettyDim(d: keyof CandidateScores): string {
  return d
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function formatVerdict(
  scores: CandidateScores,
  v: Verdict,
  candidate?: string,
  round?: string
): string {
  const head =
    candidate || round
      ? `## Candidate: ${candidate ?? "?"}${round ? ` — Round: ${round}` : ""}\n\n`
      : "";
  const rows = (Object.keys(scores) as (keyof CandidateScores)[])
    .map((k) => `- ${prettyDim(k)}: ${scores[k]}/3`)
    .join("\n");

  return `# Candidate Scorecard

${head}## Scores
${rows}

## Tally
- Strong (3): ${v.strong_count}/8
- Weak (1): ${v.weak_count}/8
${v.disqualifying_weakness ? `- Disqualifying weakness on critical dimension: **${v.disqualifying_weakness}**\n` : ""}

## Verdict
**${v.headline}**

${v.rationale}

## Next step
${
  v.band === "advance"
    ? "Schedule Round 3 (closing conversation). Negotiate the first-90-days mandate BEFORE the offer."
    : v.band === "maybe"
      ? "Panel debrief. Decide whether to re-interview on the weakest dimension or compare against the next finalist before deciding."
      : "Keep searching. Brief the search partner on which dimensions didn't show up."
}`;
}
