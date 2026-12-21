# Client Intake — blvxx Payment Integration Assurance Pilot

Use this checklist before confirming a pilot. Do not request credentials or customer data in the initial conversation. Review the [public security and data-handling boundary](https://blvxx.github.io/portfolio/security-data-handling.html) and the internal [Client Data Handling Runbook](CLIENT_DATA_HANDLING_RUNBOOK.md).

## A. Business context

| Question | Client response |
|---|---|
| Company / product | |
| Main contact and role | |
| Business email | |
| Country / time zone | |
| What decision should the pilot support? (release, handover, incident, regression) | |
| Desired delivery window | |

## B. Integration under test

| Question | Client response |
|---|---|
| Provider / upstream system | |
| Receiving application / ERP / CRM / ledger | |
| Environment (sandbox / staging) | |
| One critical business flow | |
| Expected final state | |
| API or webhook documentation URL | |
| Event types / API methods in scope | |
| Known failure modes or recent symptoms | |
| Correlation / transaction IDs available? | |
| Is provider/ledger export reconciliation needed? | |
| What stable matching key can be used after pseudonymisation? | |
| Does each source have exactly one row per payment, or are there split entries, fees, refunds or partial captures? | |
| Which currencies and minor-unit precision are present? | |
| Estimated row count in each export (pilot cap: 5,000 rows per file) | |

## C. Permission and safety gate

- [ ] The client confirms it owns the environment or has authority to test it.
- [ ] The exact base URL, endpoint and allowed actions are written down.
- [ ] The environment is non-production.
- [ ] Test accounts and sandbox tokens are used.
- [ ] No real card numbers or production customer personal data are supplied.
- [ ] Any CSV exports are minimised and payment IDs are pseudonymised consistently in both files before transfer.
- [ ] No production writes, settlement, refunds or irreversible side effects are permitted.
- [ ] Rate limits, test windows and any prohibited actions are recorded.
- [ ] The client identifies a contact who can stop the test immediately.

**Do not begin execution unless all required boxes are checked and written authorisation is recorded. The operator's workstation/security baseline and the actual transfer/storage method must also be verified before any client data or credentials are received.**

## D. Data and access

| Item | Status / details |
|---|---|
| Sanitised payload examples received | |
| Expected amount / currency / status rules | |
| Test credentials provisioned through approved secret channel | |
| Least-privilege access confirmed | |
| Test window | |
| Client emergency / stop contact | |
| Approved secure transfer channel (dummy-tested) | |
| Approved private working location and access list | |
| Third-party storage/transfer services or subprocessors disclosed | |
| Incident contact and notification route | |
| Approved evidence storage and report-transfer method | |
| Retention deadline / deletion method | |
| Backup/version-history limitations disclosed | |

Never place secrets in this intake file, GitHub issues, ordinary email, screenshots or the public repository. Record only the fact that access was provisioned, not the credential itself. Do not upload client CSV exports or generated reports to this public repository; use only the approved private workspace recorded in the SOW. Do not copy client data into ChatGPT, public GitHub, public CI artifacts or an unapproved cloud sync location.

## E. Pilot boundary

- One integration between two systems.
- One end-to-end business flow.
- Up to eight agreed test scenarios.
- One authorised sandbox/staging environment.
- Evidence-backed report and one handover call of up to 30 minutes.
- Target turnaround up to three business days after scope, access and test data are ready.
- Fixed pilot price €99; taxes, invoice and payment arrangements confirmed before start.
- Anything outside the above requires a separate written scope and price.

## F. Sign-off

| Approval | Name / date |
|---|---|
| Client authority to test | |
| Approved scope and scenarios | |
| Approved test window | |
| Approved access and data boundary | |
| Commercial terms accepted | |
| Start authorised by both sides | |

## G. Completion

- [ ] All agreed scenarios have a recorded result.
- [ ] Evidence is redacted and does not expose secrets or personal data.
- [ ] Findings include steps to reproduce and impact.
- [ ] Residual risks and limitations are stated.
- [ ] Client receives the report through the approved channel.
- [ ] Handover completed.
- [ ] Client artefacts are deleted/retained according to the agreed terms.
- [ ] Any testimonial, logo or case study permission is separately documented.