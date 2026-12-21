# Security policy

Do not publish secrets, tokens, cookies, private customer data or unredacted production logs in issues or pull requests.

For a suspected vulnerability, avoid posting exploit details publicly. Contact the repository owner privately through GitHub's security reporting feature when enabled. Include affected versions, impact, safe reproduction notes and a suggested mitigation.

GitHub Actions should use least-privilege permissions. Do not use pull_request_target to execute untrusted pull-request code with write permissions.


## Client engagement data

Do not commit client exports, evidence, credentials, tokens, cookies, production logs or customer records to this public repository. Client materials must remain outside public Git, public Actions artifacts, public Pages and issue attachments. The service-specific data boundary and no-start controls are documented in [Security & Data Handling](security-data-handling.html) and the [Client Data Handling Runbook](docs/CLIENT_DATA_HANDLING_RUNBOOK.md).

This repository's security policy concerns the public source code. It is not a client DPA, privacy notice or promise that a client-data processing environment is already approved.
