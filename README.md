<h1 align="center">CAO: Hiring MCP</h1>

<p align="center">
  <b>One URL. Any LLM. Run a disciplined Chief Agency Officer search — JD, three rounds, work sample, technical review, scoring.</b>
</p>

<p align="center">
  <a href="https://cao-hiring-mcp.levitin.workers.dev"><img alt="Live" src="https://img.shields.io/badge/live-cao--hiring--mcp.levitin.workers.dev-00C7B7?style=flat-square"></a>
  <img alt="MCP" src="https://img.shields.io/badge/MCP-Streamable_HTTP-7C3AED?style=flat-square">
  <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue?style=flat-square">
</p>

---

## What this is

You've decided to hire a Chief Agency Officer. Now the question is whether your search produces a real CAO or another C-suite hire that looks the part for six months and then quietly converts into someone else's job.

Most C-suite searches fail at the work sample stage by going personality-only. This MCP makes the search disciplined: the right JD, the three rounds, the work sample that does the load-bearing work, the technical review (run by a technically credible person — never the CEO), the unlisted reference plan, and the first-90-days mandate negotiated **before** the offer goes out.

The MCP delivers the skill, the [full subarticle](https://ai-lead.levitin.io/chief-agency-officer/), five printable templates (interview questions, scorecard, work sample guide, technical review, reference checks), and deterministic candidate scoring into whatever LLM you're already paying for. Free to run, identical across Claude / ChatGPT / Gemini.

---

## Install in 30 seconds

### Claude Code (one command)

```bash
claude mcp add cao-hiring --transport http \
  https://cao-hiring-mcp.levitin.workers.dev/mcp
```

Restart Claude Code. The `start_cao_hiring` tool and `cao-hiring` prompt will appear.

<details>
<summary><b>Claude Desktop</b></summary>

```json
{
  "mcpServers": {
    "cao-hiring": {
      "url": "https://cao-hiring-mcp.levitin.workers.dev/mcp"
    }
  }
}
```
</details>

<details>
<summary><b>Claude.ai (web)</b></summary>

Settings → **Connectors** → **Add custom connector** → paste:

```
https://cao-hiring-mcp.levitin.workers.dev/mcp
```
</details>

<details>
<summary><b>ChatGPT</b> (Pro / Team / Enterprise)</summary>

Settings → **Connectors** → **Custom MCP** → paste the URL above.
</details>

<details>
<summary><b>Gemini CLI</b></summary>

`~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "cao-hiring": {
      "httpUrl": "https://cao-hiring-mcp.levitin.workers.dev/mcp"
    }
  }
}
```
</details>

---

## How to use it

Six stages. The MCP routes you to the right one.

```
You: I'm briefing a search partner this week. Draft the JD with me.
LLM: [calls start_cao_hiring + get_round("jd") — gives you the 5-component
      job description content verbatim-ready for the search firm]
```

```
You: We're running Round 2 next Wednesday. Help me design the work sample.
LLM: [calls get_round("work_sample") — work sample design guide;
      get_round("technical_review") — what the CTO should ask in their segment]
```

```
You: My CTO gave the finalist 3/3 on every technical dimension. The panel
     scored 3/3 on Initiative, Verification, Taste, Question quality, Ownership,
     Scope expansion. Feedback metabolism 2. Ambiguity tolerance 2.
LLM: [calls score_candidate(3,3,3,3,2,2,3,3) → ADVANCE: 6/8 strong, no
      disqualifying weakness. Next step: Round 3 closing conversation.]
```

```
You: A candidate scored 3 on everything except Ownership = 1.
LLM: [calls score_candidate(...,ownership:1) → PASS — disqualifying weakness
      on Ownership. Even with 7/8 strong, the rule blocks Advance.]
```

---

## The eight dimensions

Per the interview scorecard:

| Dimension | What strong looks like | Disqualifier (score 1) |
|---|---|---|
| Initiative | Pushes work forward without prompting. | Waits for direction. |
| Verification | Checks their own and others' output. | Trusts outputs without testing. |
| Taste | Tells good work from mediocre. | Everything looks fine to them. |
| Question quality | Asks the question that reframes the problem. | Jumps to solutions. |
| Feedback metabolism | Names a recent mistake clearly. | Every story ends in success. |
| Ambiguity tolerance | Operates without complete information. | Needs every variable defined. |
| Ownership | Says "I" for results, not "we" for failures. | Attributes losses to others. |
| Scope expansion | Has expanded a mandate before. | Growth was lateral only. |

**Critical disqualifier rule:** any 1 on Ownership or Feedback metabolism = automatic PASS, regardless of how strong the rest is. The scoring tool enforces this deterministically.

---

## What gets loaded

| Artifact | What it is |
|---|---|
| **Skill** | How to coach the CEO through each search stage. |
| **Reference** | Full text of the article — role shape, JD, 3 rounds, work sample, technical review, first-90-days, references. |
| **Interview questions** | 8 dimensions × 2 questions each. Used in Round 1 and 2. |
| **Interview scorecard** | 1/2/3 scoring per dimension + verdict mapping. |
| **Work sample design guide** | 60-minute real-problem test construction. The load-bearing test. |
| **Technical review** | CTO-led segment, 6 questions on production AI, scale, failure modes, evals, buy/build, pragmatism. |
| **Reference check questions** | 6 questions for the unlisted references the candidate didn't put on their list. |

---

## What the server exposes

| Type | Name | Description |
|---|---|---|
| Tool | `start_cao_hiring` | Returns the full kit + a directive to ask which stage. Optional `company_stage` hint (`seed`/`series-a`/`series-b+`). |
| Tool | `get_round` | Args: `round` (one of `jd`, `ceo_screen`, `exec_panel`, `work_sample`, `technical_review`, `references`, `closing`). Returns that round's brief. |
| Tool | `score_candidate` | Args: 8 dimension scores 1–3 + optional candidate name and round label. Returns ADVANCE / MAYBE / PASS with rationale and next step. |
| Prompt | `cao-hiring` | Same as the start tool. |
| Resource | `skill://cao-hiring` | The coaching skill. |
| Resource | `reference://hiring-cao` | The article body. |
| Resource | `template://interview-questions` | Interview question bank. |
| Resource | `template://interview-scorecard` | Scoring form. |
| Resource | `template://work-sample-guide` | Work sample design guide. |
| Resource | `template://technical-review` | Technical review guide. |
| Resource | `template://reference-check-questions` | Reference call questions. |

---

## Privacy

- **No authentication.** Public read-only endpoint.
- **No tracking.** No analytics, no per-user logs.
- **No candidate data uploads.** The scoring tool takes 8 integers and an optional name string; your candidate's actual interview responses never leave your LLM.

---

## Run your own copy

```bash
git clone git@github.com:teionarr/cao-hiring-mcp.git
cd cao-hiring-mcp
npm install
npx wrangler login
npm run deploy
```

---

## The four-MCP family

| # | Card | MCP | URL |
|---|---|---|---|
| 01 | How to talk to your exec team | [cao-exec-conversation](https://github.com/teionarr/cao-exec-conversation-mcp) | `https://cao-exec-conversation-mcp.levitin.workers.dev/mcp` |
| 02 | Adopt the toolkit without the title | [cao-toolkit](https://github.com/teionarr/cao-toolkit-mcp) | `https://cao-toolkit-mcp.levitin.workers.dev/mcp` |
| 03 | Hiring a Chief Agency Officer | **cao-hiring** (this) | `https://cao-hiring-mcp.levitin.workers.dev/mcp` |
| 04 | Hiring agency-first people | [cao-agency-first-hiring](https://github.com/teionarr/cao-agency-first-hiring-mcp) | `https://cao-agency-first-hiring-mcp.levitin.workers.dev/mcp` |

Umbrella repo: [chief-agency-officer](https://github.com/teionarr/chief-agency-officer).

---

## License

MIT. The skill, reference, and templates are based on original work by [@teionarr](https://github.com/teionarr) at [ai-lead.levitin.io](https://ai-lead.levitin.io).
