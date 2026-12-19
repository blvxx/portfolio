# AI Development Toolkit

This toolkit makes AI-assisted changes consistent across repositories instead of relying on chat history.

## Files

- .github/copilot-instructions.md: repository-wide rules and quality/security boundaries.
- .github/instructions/*.instructions.md: path-specific Python and frontend rules.
- .github/prompts/*.prompt.md: repeatable task prompts for features, bugs, tests, reviews and releases.
- .github/agents/*.agent.md: role-oriented agents for architecture, implementation, QA and code review.
- AGENTS.md: project operating rules copied into generated projects by the factory.

## Recommended use

1. Ask Architect to inspect the code and produce the smallest safe plan.
2. Use Developer to implement one vertical slice and regression test.
3. Use QA to check acceptance criteria and failure paths.
4. Use Reviewer to inspect the diff for defects and security concerns.
5. Update development plan and README only when implementation changes actual behavior or setup.

AI output is a proposal, not proof. Only executed tests, builds, review evidence and deployment checks justify completion claims. Do not grant agents access to secrets or private repositories by default.
