# Security Readiness Checklist — blvxx Payment Integration Assurance

**Status date:** 21 December 2026  
**Purpose:** distinguish written controls from controls verified on the real operating environment.  
**Rule:** no client data or credentials are accepted until every mandatory control is verified and the specific engagement is approved. Russian version: [Чек-лист готовности безопасности](SECURITY_READINESS_CHECKLIST_RU.md).

## Current baseline

| Area | Documented | Technically verified | Current decision |
|---|---|---|---|
| Synthetic data and sandbox-only service boundary | Yes | Not applicable to public demo | Allowed for demo |
| No secrets or client records in public GitHub | Yes | Repository boundary must be checked per engagement | Continue public synthetic work only |
| Written authorisation and SOW gate | Yes | Per-client | No client testing before sign-off |
| Local device encryption | Requirement documented | Not verified on operator's workstation | BLOCKED for client data |
| Endpoint protection and OS updates | Requirement documented | Not verified | BLOCKED for client data |
| MFA for GitHub and email | Requirement documented | Not verified | BLOCKED for client data |
| Password manager / secret sharing | Requirement documented | Actual method not selected/tested | BLOCKED for credentials |
| Secure file transfer | Requirement documented | Actual channel not selected/tested | BLOCKED for client files |
| Private working location and backup exclusions | Requirement documented | Not verified | BLOCKED for client files |
| Retention and deletion | SOW fields exist | No fixed operating schedule verified | Per-engagement gate incomplete |
| Incident response contact and route | Requirement documented | Must be agreed with each client | Per-engagement gate incomplete |
| Legal review of privacy/DPA/SOW | Template caveat present | Not confirmed | No compliance claim |

## Mandatory actions before the first client dataset

- [ ] Verify and record OS update status.
- [ ] Verify and record full-disk encryption status.
- [ ] Verify and record endpoint protection status.
- [ ] Verify automatic screen lock and sign-in.
- [ ] Verify separate operator account and access boundary.
- [ ] Enable/verify MFA for GitHub and the service email account.
- [ ] Choose a password manager and verify it is not storing secrets in plain text or synced public files.
- [ ] Choose one client-approved secure channel for secret delivery; test the workflow with dummy material only.
- [ ] Choose one approved private working location; confirm it is not a public Git repository or uncontrolled sync folder.
- [ ] Understand local backups, recycle bin, downloads and cloud sync behaviour for that location.
- [ ] Decide whether third-party storage or transfer services are involved; disclose and review them before client data arrives.
- [ ] Agree the retention deadline and deletion method in the SOW for every engagement.
- [ ] Define how deletion is recorded and what backup exceptions must be disclosed.
- [ ] Confirm client incident and stop contacts.
- [ ] Have privacy, data-processing, confidentiality, liability and cross-border contract terms reviewed by an appropriate professional for the actual jurisdiction and engagement.

## Allowed before the gate is complete

- Public demonstration with synthetic data.
- Documentation and code development using fictional fixtures.
- Initial discovery conversations that do not request credentials, client files or personal customer data.
- Review of public API documentation and vendor sandbox documentation.

## Not allowed before the gate is complete

- Receiving or opening client exports, logs or payloads.
- Receiving credentials, tokens, cookies or private keys.
- Copying client files into the workstation, ChatGPT, GitHub Issues, repository files or Actions artifacts.
- Connecting to a client environment, even if it is described as staging, before written authority and the security gate are complete.
- Claiming a completed certification, security review, GDPR compliance or secure storage capability that has not been independently verified.

## Approval record

- Operator / date:
- Workstation baseline evidence reference (no secrets):
- MFA evidence reference:
- Transfer channel and dummy-test result:
- Working location and sync/backup review:
- Retention/deletion procedure:
- Legal review status:
- Final decision: BLOCKED / APPROVED FOR A SPECIFIC ENGAGEMENT
