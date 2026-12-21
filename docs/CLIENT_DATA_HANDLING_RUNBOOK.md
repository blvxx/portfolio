# Client Data Handling Runbook

**Status:** proposed operating procedure; technical controls must be verified before any client material is accepted.  
**Applies to:** blvxx Payment Integration Assurance pilots and separately scoped regression work.  
**Public explanation:** [Security & Data Handling (EN)](../security-data-handling.html) · [Безопасность и обработка данных (RU)](../security-data-handling-ru.html). Windows readiness: [checklist EN](SECURITY_READINESS_CHECKLIST.md) · [чек-лист RU](SECURITY_READINESS_CHECKLIST_RU.md).

> This runbook is not proof that a control is already configured. Never mark a control complete based only on this document. Record observed settings or evidence in the engagement's private checklist.

## 1. Non-negotiable no-start rule

Do not receive, open or process client files, secrets or customer data until all of the following are true:

- Written authority and SOW identify the client, environment, endpoints, permitted actions and stop-contact.
- The engagement has a named data owner and a clear purpose for every requested field.
- Only synthetic or client-sanitised data is in scope. Production customer data, raw cardholder data and production credentials are excluded from the standard pilot.
- The client and provider agree the approved transfer channel, working location, people with access, retention deadline, deletion process and incident contact.
- The provider's workstation and account security baseline has been checked and recorded.
- Any third-party service or subprocessor involved in transfer, storage, backup or delivery has been disclosed and approved where required.
- The client confirms that test data and sandbox access are ready.
- If any gate is missing, stop. Do not substitute ordinary email, public GitHub, chat uploads or a personal cloud link.

## 2. Data classification and allowed handling

| Class | Examples | Standard pilot handling |
|---|---|---|
| Public | API documentation, public sandbox docs, synthetic fixtures | May be stored in public project docs only when licence/terms permit |
| Synthetic | Fictional payment IDs, generated payloads and test balances | Preferred; may be used in public demos if clearly labelled synthetic |
| Sanitised client test data | Client-prepared payloads/exports with identifiers pseudonymised and unnecessary columns removed | Accept only after written scope, transfer/storage controls and retention are approved |
| Confidential project material | Non-public architecture, endpoint names, client-only business rules | Keep in approved private workspace; never publicise without permission |
| Secrets | API keys, passwords, bearer tokens, private keys, cookies | Never place in source files, SOW, intake form, tickets, reports, screenshots or logs; provision only through an agreed secret channel |
| Restricted / prohibited | Full card numbers, CVV, production credentials, raw production customer records | Not accepted under the standard pilot |

A hashed or pseudonymised identifier can still be personal data in some contexts. Do not assume pseudonymisation automatically removes legal obligations. The client must prepare the dataset and agree its classification before transfer.

## 3. Workstation and account baseline — verify before intake

Mark PASS only after direct verification. If the setting is unavailable or unclear, mark BLOCKED and do not accept data.

| Control | Required evidence | Status |
|---|---|---|
| Supported OS and security updates | Update status and current restart state checked | NOT VERIFIED |
| Full-disk encryption | Device encryption/BitLocker status checked on the actual device | NOT VERIFIED |
| Endpoint protection | Active protection and signatures/status checked | NOT VERIFIED |
| Screen lock | Automatic lock enabled; sign-in required after lock | NOT VERIFIED |
| Account separation | Only the intended operator account can access working data | NOT VERIFIED |
| MFA | MFA enabled on GitHub and the email account used for the engagement | NOT VERIFIED |
| Password manager | Approved password manager available; no secrets kept in plain text | NOT VERIFIED |
| Browser/session hygiene | No shared browser profile or unmanaged extension used for client access | NOT VERIFIED |
| Backup and sync review | Cloud sync, consumer backup and removable-media behaviour understood; client folder excluded where required | NOT VERIFIED |
| Public source-control boundary | Working directory is outside public repository and Git worktree; no client files tracked | NOT VERIFIED |
| Secure transfer | Client-approved secret/file transfer channel tested without sending real secrets | NOT VERIFIED |
| Deletion capability | Recycle bin, local copies, sync folders and known backup behaviour understood | NOT VERIFIED |

### Windows verification notes

For the actual Windows workstation, the operator may inspect the device before an engagement:

- Device encryption: Windows Security / Settings, or Get-BitLockerVolume in an elevated PowerShell session where BitLocker cmdlets are available.
- Microsoft Defender status: Get-MpComputerStatus.
- OS update status: Windows Update settings.
- MFA: sign in to the account security pages for GitHub and the email account and verify the configured second factor.
- Local folder boundary: confirm that the engagement workspace is not inside a Git repository, public sync folder or shared folder.

These checks are a guide, not remote verification. No status is assumed from this runbook.

## 4. Intake and preparation

1. Assign an engagement ID that does not contain a customer name or payment identifier.
2. Save the approved SOW and the completed private data-handling checklist outside public source control.
3. List each requested field and why it is needed. Remove anything not needed.
4. Ask the client to sanitise/pseudonymise before transfer. For CSV reconciliation, request only the required fields and agreed matching key; do not accept full provider exports by default.
5. Confirm the exact approved transfer and working location before a file is sent.
6. Confirm retention/deletion dates and who can approve an extension.
7. Record the client stop-contact and incident contact.
8. Verify file names, archive contents and payloads for accidental secrets or personal data before processing. If prohibited content is found, stop and contact the client; do not copy it into more tools.

## 5. Access and execution

- Use a separate, least-privilege test account for each client where the system permits.
- Access only the named sandbox/staging environment, approved endpoints and test window.
- Do not use production credentials or real funds.
- Do not put credentials in command-line history, shell transcripts, environment dumps, source code, screenshots, issue trackers or reports.
- Avoid recording full request headers. If a header fragment is needed, redact the value.
- Use alias references in output; preserve a source-to-alias mapping only if necessary, in the approved private location and for the shortest agreed period.
- Capture only the minimum redacted evidence needed to reproduce a finding.
- If the system behaves differently from the agreed scope or a production endpoint is reached, stop immediately.

## 6. Report and delivery

Before sending a report:

- [ ] Search all output files for tokens, keys, cookies, passwords and personal identifiers.
- [ ] Confirm payment IDs are aliased and source row references do not reveal unnecessary details.
- [ ] Confirm no raw payload, personal data or production URL is included unintentionally.
- [ ] Confirm the report identifies the environment, scope, tested version and excluded paths.
- [ ] Confirm PASS, FAIL, BLOCKED and NOT TESTED are not conflated.
- [ ] Confirm the report is transferred using the agreed channel.
- [ ] Confirm only the agreed recipient receives it.

Never upload client artifacts to public GitHub repositories, public Actions artifacts, public Pages, issue attachments or portfolio screenshots.

## 7. Closeout and deletion

The SOW must define a concrete retention deadline before intake. There is no automatic blanket retention promise.

At closeout:

1. Deliver the agreed report and record acceptance/handover.
2. Revoke local copies of credentials and ask the client to disable/rotate issued test credentials.
3. Delete source exports, temporary working copies, screenshots, logs and intermediate artifacts by the agreed deadline.
4. Include known duplicates, downloads, temporary folders, recycle bin and approved sync locations in the deletion check.
5. Consider backup/version history separately; do not claim backup deletion unless it has been verified or covered by an approved retention policy.
6. Retain only records that the SOW and applicable legal/accounting requirements permit or require.
7. Record a deletion log with engagement ID, categories deleted, date, operator and any disclosed exceptions. Do not place the client data itself in that log.
8. If deletion cannot be completed as agreed, notify the client through the agreed contact and document the reason and revised plan.

## 8. Unexpected data or suspected incident

If a secret, production record or unapproved personal data is received or exposed:

1. Stop the affected processing and do not continue the scenario.
2. Do not paste the data into another service, ticket, chat or debugging tool.
3. Restrict access to the material and avoid unnecessary duplication.
4. Notify the named client incident contact using the agreed route.
5. Record a minimal incident note: time, category, affected location, immediate containment and contact notified. Do not reproduce the sensitive content.
6. Follow the engagement agreement and applicable legal instructions for any further notification, preservation or deletion.
7. Resume only after the client gives written direction and the scope/data boundary is safe again.

## 9. Per-engagement private checklist

Copy this section into a private work record, never into a public issue or repository with client details.

- Engagement ID:
- Client legal entity / authorised contact:
- SOW version and approval date:
- Approved environment and endpoints:
- Allowed actions and test window:
- Data categories and required fields:
- Evidence and redaction rules:
- Secure transfer channel:
- Working location / access list:
- Security baseline verification reference:
- Third-party services/subprocessors:
- Retention deadline:
- Deletion method and exceptions:
- Incident contact:
- Credentials revoked / client rotation confirmed:
- Deletion log reference:
- Final closeout approval:

## 10. Activation status

This runbook is ready as a documented control design. It is **not yet operationally approved**. Before accepting any client dataset or secret, the operator must verify every applicable control in section 3, choose and test the actual transfer/storage method, complete the retention and deletion rules in the SOW, and obtain any required professional review.
