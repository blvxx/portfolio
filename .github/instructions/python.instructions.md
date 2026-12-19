---
applyTo: "**/*.py"
---

- Use Python 3.11+ unless the project pins another supported version.
- Add type hints to public functions and keep modules cohesive.
- Prefer the standard library until a third-party dependency provides clear value.
- Use pytest for behavior tests and Ruff for linting.
- Avoid import-time side effects, hidden network calls and filesystem writes outside explicit paths.
- Include deterministic tests for error handling and invalid input.
- Keep CLI output actionable and provide non-zero exit codes for failures.
