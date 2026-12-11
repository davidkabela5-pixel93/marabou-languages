# Security policy

## Reporting a vulnerability

Please do not publish suspected security vulnerabilities, credentials, personal information, or exploit details in public issues or pull requests. Report them privately to the repository owner using GitHub private vulnerability reporting when available, or through an established private contact channel.

## Scope

Security reports should identify the affected component, potential impact, and reproduction steps without including live secrets or personal data. Do not test against third-party systems without authorization.

## Operational safeguards

- Store tokens, private keys, and personal records outside the repository; use least-privilege GitHub Actions secrets and protected environments where available.
- Keep dependency update pull requests subject to CI and human review; no automatic production changes.
- Avoid publishing sensitive data in logs, workflow artifacts, screenshots, and diagnostics.
- Rotate any accidentally exposed credential and remove it from active use; deleting a Git file alone does not remove its history.
- Treat a passing CI test as a functional check, not as evidence of complete security.
