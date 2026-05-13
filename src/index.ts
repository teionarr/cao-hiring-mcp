import { McpAgent } from "agents/mcp";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { buildHiringKit } from "./kit.js";
import {
  SKILL_TEXT,
  REFERENCE_TEXT,
  MAIN_ARTICLE_TEXT,
  INTERVIEW_QUESTIONS_TEMPLATE,
  INTERVIEW_SCORECARD_TEMPLATE,
  WORK_SAMPLE_GUIDE_TEMPLATE,
  TECHNICAL_REVIEW_TEMPLATE,
  REFERENCE_CHECK_TEMPLATE,
} from "./content.js";
import { getRound, knownRoundIds } from "./rounds.js";
import { scoreCandidate, formatVerdict, type CandidateScores, type DimensionScore } from "./scoring.js";

const SERVER_NAME = "cao-hiring";
const SERVER_VERSION = "1.0.0";

export class HiringCAOMCP extends McpAgent {
  server = new McpServer({
    name: SERVER_NAME,
    version: SERVER_VERSION,
  });

  async init() {
    this.server.registerTool(
      "start_cao_hiring",
      {
        title: "Start the CAO hiring process",
        description:
          "Begin coaching the CEO through a disciplined Chief Agency Officer " +
          "search. Returns the skill, the full article, and the interview " +
          "scorecard template, with a directive to ask which stage the user " +
          "is in (JD drafting / Round 1 prep / Round 2 / references / Round 3 " +
          "/ decision).",
        inputSchema: {
          company_stage: z
            .enum(["seed", "series-a", "series-b+"])
            .optional()
            .describe(
              "Optional company stage hint. Helps anchor comp band guidance."
            ),
        },
      },
      async ({ company_stage }) => ({
        content: [
          { type: "text", text: buildHiringKit({ companyStage: company_stage }) },
        ],
      })
    );

    this.server.registerTool(
      "get_round",
      {
        title: "Get round-specific content",
        description:
          "Return one round's full prep — questions, scorecard, interviewer brief, " +
          "what to listen for. Round ids: 'jd' (Block 02 job description), " +
          "'ceo_screen' (Round 1), 'exec_panel' (Round 2 panel structure), " +
          "'work_sample' (Round 2 work sample design guide), 'technical_review' " +
          "(Round 2 technical segment), 'references' (unlisted-reference call " +
          "questions), 'closing' (Round 3 first-90-days mandate negotiation).",
        inputSchema: {
          round: z
            .string()
            .describe(
              "Round id. Examples: 'jd', 'ceo_screen', 'exec_panel', " +
                "'work_sample', 'technical_review', 'references', 'closing'."
            ),
        },
      },
      async ({ round }) => {
        const r = getRound(round);
        if (!r) {
          return {
            isError: true,
            content: [
              {
                type: "text",
                text:
                  `Unknown round '${round}'. ` +
                  `Known: ${knownRoundIds().join(", ")}.`,
              },
            ],
          };
        }
        return {
          content: [{ type: "text", text: `## ${r.title}\n\n${r.body}` }],
        };
      }
    );

    this.server.registerTool(
      "score_candidate",
      {
        title: "Score a candidate and get the verdict",
        description:
          "Apply the article's verdict logic to per-dimension scores. Each of " +
          "the 8 dimensions scored 1 (weak), 2 (acceptable), or 3 (strong). " +
          "Returns the verdict — ADVANCE / MAYBE / PASS — with the rationale " +
          "and the next concrete step. Disqualifier rule: any 1 on Ownership " +
          "or Feedback metabolism blocks Advance regardless of other scores.",
        inputSchema: {
          initiative: z.number().int().min(1).max(3),
          verification: z.number().int().min(1).max(3),
          taste: z.number().int().min(1).max(3),
          question_quality: z.number().int().min(1).max(3),
          feedback_metabolism: z.number().int().min(1).max(3),
          ambiguity_tolerance: z.number().int().min(1).max(3),
          ownership: z.number().int().min(1).max(3),
          scope_expansion: z.number().int().min(1).max(3),
          candidate: z.string().max(120).optional(),
          round: z.string().max(60).optional(),
        },
      },
      async (args) => {
        const scores: CandidateScores = {
          initiative: args.initiative as DimensionScore,
          verification: args.verification as DimensionScore,
          taste: args.taste as DimensionScore,
          question_quality: args.question_quality as DimensionScore,
          feedback_metabolism: args.feedback_metabolism as DimensionScore,
          ambiguity_tolerance: args.ambiguity_tolerance as DimensionScore,
          ownership: args.ownership as DimensionScore,
          scope_expansion: args.scope_expansion as DimensionScore,
        };
        const v = scoreCandidate(scores);
        return {
          content: [
            { type: "text", text: formatVerdict(scores, v, args.candidate, args.round) },
          ],
        };
      }
    );

    this.server.registerPrompt(
      "cao-hiring",
      {
        title: "Run the CAO hiring process",
        description:
          "Coach the CEO through the JD, three rounds, work sample, technical " +
          "review, references, and first-90-days mandate negotiation.",
        argsSchema: {
          company_stage: z.enum(["seed", "series-a", "series-b+"]).optional(),
        },
      },
      ({ company_stage }) => ({
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: buildHiringKit({ companyStage: company_stage }),
            },
          },
        ],
      })
    );

    // Resources
    this.server.registerResource(
      "skill",
      "skill://cao-hiring",
      {
        title: "CAO hiring skill",
        description:
          "The coaching skill: stage placement, JD drafting, round delivery, " +
          "candidate scoring, failure-mode surfacing.",
        mimeType: "text/markdown",
      },
      async (uri) => ({
        contents: [{ uri: uri.href, mimeType: "text/markdown", text: SKILL_TEXT }],
      })
    );

    this.server.registerResource(
      "main-article",
      "reference://chief-agency-officer-main",
      {
        title: "The Chief Agency Officer — main article (full thesis)",
        description:
          "The full main article on the Chief Agency Officer role and the " +
          "four-way framework. The 'why' behind every MCP in this family.",
        mimeType: "text/markdown",
      },
      async (uri) => ({
        contents: [
          { uri: uri.href, mimeType: "text/markdown", text: MAIN_ARTICLE_TEXT },
        ],
      })
    );

    this.server.registerResource(
      "reference",
      "reference://hiring-cao",
      {
        title: "Hiring a Chief Agency Officer (article)",
        description: "Full text of the subarticle.",
        mimeType: "text/markdown",
      },
      async (uri) => ({
        contents: [{ uri: uri.href, mimeType: "text/markdown", text: REFERENCE_TEXT }],
      })
    );

    const tplResources: [string, string, string, string, string][] = [
      [
        "interview-questions-template",
        "template://interview-questions",
        "Interview questions",
        "8 dimensions × 2 questions per dimension. Used in Round 1 and Round 2.",
        INTERVIEW_QUESTIONS_TEMPLATE,
      ],
      [
        "interview-scorecard-template",
        "template://interview-scorecard",
        "Interview scorecard",
        "1/2/3 scoring per dimension + verdict mapping (Advance / Maybe / Pass).",
        INTERVIEW_SCORECARD_TEMPLATE,
      ],
      [
        "work-sample-template",
        "template://work-sample-guide",
        "Work sample design guide",
        "How to construct a 60-minute real-problem test. The load-bearing test.",
        WORK_SAMPLE_GUIDE_TEMPLATE,
      ],
      [
        "technical-review-template",
        "template://technical-review",
        "Technical review",
        "CTO-led technical segment. 6 questions on production AI systems, scale, failure modes, evals, buy/build.",
        TECHNICAL_REVIEW_TEMPLATE,
      ],
      [
        "reference-check-template",
        "template://reference-check-questions",
        "Reference check questions",
        "6 unmanaged-reference questions for unlisted contacts.",
        REFERENCE_CHECK_TEMPLATE,
      ],
    ];
    for (const [name, uri, title, description, text] of tplResources) {
      this.server.registerResource(
        name,
        uri,
        { title, description, mimeType: "text/markdown" },
        async (u) => ({
          contents: [{ uri: u.href, mimeType: "text/markdown", text }],
        })
      );
    }
  }
}

const LANDING_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>CAO Hiring MCP</title>
  <style>
    :root { color-scheme: light dark; }
    body { font: 16px/1.6 -apple-system, system-ui, sans-serif; max-width: 640px; margin: 4rem auto; padding: 0 1.5rem; }
    code, pre { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    pre { background: #f4f4f4; padding: 1rem; border-radius: 6px; overflow-x: auto; }
    @media (prefers-color-scheme: dark) { pre { background: #1a1a1a; } }
    h1 { margin-bottom: 0.25rem; }
    .sub { color: #666; margin-top: 0; }
  </style>
</head>
<body>
  <h1>CAO: Hiring MCP</h1>
  <p class="sub">Run a disciplined Chief Agency Officer search — JD, 3 rounds, work sample, technical review, scoring.</p>

  <h2>Install (Claude Code, one command)</h2>
  <pre>claude mcp add cao-hiring --transport http \\
  https://cao-hiring-mcp.levitin.workers.dev/mcp</pre>

  <p>Other clients: see the <a href="https://github.com/teionarr/cao-hiring-mcp">README</a>.</p>
  <p>Article: <a href="https://ai-lead.levitin.io/chief-agency-officer/">ai-lead.levitin.io/chief-agency-officer</a></p>
</body>
</html>`;

type Env = Record<string, unknown>;

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/sse" || url.pathname === "/sse/message") {
      return HiringCAOMCP.serveSSE("/sse").fetch(request, env, ctx);
    }
    if (url.pathname === "/mcp") {
      return HiringCAOMCP.serve("/mcp").fetch(request, env, ctx);
    }
    if (url.pathname === "/healthz") {
      return new Response("ok", { status: 200, headers: { "content-type": "text/plain" } });
    }
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(LANDING_HTML, {
        status: 200,
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" },
      });
    }
    return new Response("Not found", { status: 404 });
  },
};
