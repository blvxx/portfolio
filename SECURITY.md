# Security policy

Do not publish secrets, tokens, cookies, private customer data or unredacted production logs in issues or pull requests.

For a suspected vulnerability, avoid posting exploit details publicly. Contact the repository owner privately through GitHub's security reporting feature when enabled. Include affected versions, impact, safe reproduction notes and a suggested mitigation.

GitHub Actions should use least-privilege permissions. Do not use pull_request_target to execute untrusted pull-request code with write permissions.
