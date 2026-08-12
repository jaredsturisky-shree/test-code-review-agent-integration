# test-code-review-agent-integration

Proves the Shree Partners **AI Code Review** agent runs in a repository other
than the one it lives in.

The entire integration is `.github/workflows/ai-review.yml` — 15 lines that call
the shared action. The agent's logic and security rulebook stay in
`test-bcd-japan-code-review-agent`, so rule changes reach this repository with
no edit here.

Open a pull request and the agent reviews the diff and comments on it. Critical
findings fail the check; warnings are advisory.
