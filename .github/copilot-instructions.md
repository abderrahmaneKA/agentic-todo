# Project rules for Copilot
- Node 22, ES modules, no new runtime dependencies without an issue that approves them.
- Every change ships with tests using node:test. Run `npm test` before proposing a PR.
- Never edit `.github/workflows/` or `infra/` unless the issue explicitly asks for it.
- Open PRs using the template: Plan, Success criteria, Evidence, Rollback.
