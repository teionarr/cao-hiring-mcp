Technical review
A segment in Round 2, run by the most technically credible person on the team — CTO, VP Engineering, or staff engineer. Not the CEO. Set the time based on what's needed. Tests whether the candidate can build production AI systems and reason about scale.
What you're testing
•  Production AI system architecture — components, interfaces, observability, failure handling.
•  Data scale — latency, throughput, cost at orders of magnitude beyond today's load.
•  Failure modes — what breaks first, how you'd know, how you'd recover.
•  Evals and feedback loops — design of evaluation suites, regression detection, production signal flowing back to model and prompt iteration.
•  Buy vs build — real trade-offs, not framework recitation.
•  Pragmatism — have they shipped production systems, or just consulted on them?
Questions
→  Walk me through the architecture of an AI agent system you've shipped or designed. What were the components? Where did it break first?
Listen for: Names specific components (retrieval, inference, eval, fallback, observability). Names the actual first break, not the theoretical one. Weak: high-level boxes-and-arrows, no failure narrative.
→  You're handling 10K customer support tickets a day. Design the system end to end. What are your latency and cost constraints? What changes if it's 100K a day?
Listen for: Reasons about cost-per-call, model selection, caching, batching, async vs sync. The 10x scaling answer reveals more than the 1x answer. Weak: same architecture at both scales.
→  Name three ways an LLM-based system fails in production that wouldn't show up in a demo.
Listen for: Concrete failures with concrete signals. Context window overflow, prompt injection, drift, eval gaps, latency tails, cost runaway. Weak: "hallucination" with no follow-up.
→  How would you build the eval system for the AI agent we just discussed? What gets measured before shipping? After shipping? How does production feedback flow back to model and prompt iteration?
Listen for: Concrete eval categories: correctness, latency, cost, safety, regression. Names eval-before-ship AND continuous monitoring AND feedback path from production signal back to training/prompts. Weak: "we'd track metrics" with no categories, or eval-only-before-launch with no continuous loop, or no plan for how feedback flows back.
→  When does a company at this stage build its own RAG pipeline vs use a vendor?
Listen for: Real trade-offs: latency, data sensitivity, eval requirements, team capacity, vendor lock-in. Weak: "it depends on the use case" with no decision criteria.
→  What's the most over-engineered AI thing you've seen built, and what would have shipped just as well?
Listen for: Concrete example with a concrete simpler alternative. Reveals taste plus pragmatism. Weak: complaints about other teams' work with no constructive alternative.
Verdict
Strong candidates show their thinking on the problem — naming approaches and when each applies, surfacing real risks they don't yet know how to mitigate, designing feedback loops into the system from day one, and choosing the stack to match the company's maturity rather than over- or under-engineering. Weak candidates recite finished architectures, deny risks, treat evals and feedback as an afterthought, or apply enterprise solutions to a prototype. The hire is the one whose reasoning is visible, not the one whose answer is rehearsed.
