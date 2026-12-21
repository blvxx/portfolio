# Statement of Work — blvxx Payment Integration Assurance Pilot

> Working template only. It is not a signed contract or legal advice. Complete it for each client and have the legal, tax, payment, confidentiality, liability and jurisdiction terms reviewed as appropriate. Review the [public security and data-handling boundary](https://blvxx.github.io/portfolio/security-data-handling.html) and [operational runbook](CLIENT_DATA_HANDLING_RUNBOOK.md) before approving any data transfer.

## 1. Parties

**Service provider:** [legal contracting name and registration/tax details, if applicable]  
**Client:** [legal entity name and registration details]  
**Client authorised representative:** [name, title, email]  
**Effective date:** [date]

Do not leave the contracting identity or payment/invoice route ambiguous at signature.

## 2. Objective

Independently verify one client-authorised integration in a non-production environment and provide reproducible evidence about the agreed business flow.

## 3. Approved target

- Upstream system / provider: [name]
- Receiving system: [name]
- Environment: [sandbox or staging]
- Base URL / endpoints: [approved list; do not store secrets here]
- In-scope event types / API methods: [list]
- Test window and time zone: [window]
- Client stop-contact: [name and secure contact route]

The Client confirms that it owns or is authorised to permit testing of the named systems and endpoints.

## 4. Scope and scenarios

**One integration:** [description]  
**One critical business flow:** [description]  
**Expected end state:** [description]

| # | Scenario | Expected result | Out of scope / restrictions |
|---|---|---|---|
| 1 | Happy path | | |
| 2 | Duplicate event / idempotency | | |
| 3 | Transient failure and retry | | |
| 4 | Delayed or reordered event | | |
| 5 | Invalid / unexpected payload | | |
| 6 | Provider/application status mismatch | | |
| 7 | Reconciliation / amount or currency mismatch; optional CSV export comparison if agreed | | |
| 8 | Recovery / repeat verification | | |

Only the rows explicitly agreed by both parties are authorised for execution. Up to eight scenarios are included in the pilot. If CSV export reconciliation is included, it is limited to one provider export and one ledger export, up to 5,000 rows per file, with one row per payment ID and a written matching rule. Split journal entries, fees, refunds, partial captures and chargebacks are excluded unless separately scoped.

## 5. Deliverables

- Agreed scenario matrix and execution results.
- If expressly included: read-only provider/ledger CSV reconciliation for pseudonymised exports under the agreed matching rule, with totals by currency.
- Redacted evidence and reproducible steps.
- Findings register with severity, impact and limitations.
- Residual-risk and next-action summary.
- One remote handover session of up to 30 minutes.

The report describes the tested scope and observed behaviour only. It is not a guarantee of defect absence, a security certification or regulatory attestation.

## 6. Client responsibilities

The Client will:
- provide API/webhook documentation, expected business rules and sanitised examples;
- if CSV reconciliation is included, provide agreed provider and ledger exports with pseudonymised IDs, the matching key, currency precision and documented fee/refund/split-entry treatment;
- provide a sandbox/staging environment, test accounts and least-privilege access;
- confirm legal authority for every target and action;
- identify rate limits, test windows and prohibited operations;
- provide a person authorised to pause testing;
- avoid sending raw card data, production secrets or real customer personal data.

The Service Provider may pause work if access or scope is unsafe, unauthorised or materially different from this statement.

## 7. Safety boundaries

Unless separately agreed in writing (and outside this pilot), the following are prohibited:
- production transactions or production writes;
- refunds, settlements or irreversible actions;
- testing of third-party endpoints not named above;
- penetration, load, stress or denial-of-service testing;
- access to raw payment-card data or production customer data;
- code changes, deployment or remediation.

The Client may stop the test at any time using the contact above.

## 8. Schedule and acceptance

**Start condition:** written approval of scope, authority, access, test data and commercial terms.  
**Target delivery:** up to three business days after all start conditions are satisfied.  
**Client review period:** [number] business days after report delivery.  
**Acceptance criteria:** delivery of the agreed report, scenario results and handover opportunity. Any dispute about a result should identify the specific scenario and evidence concerned.

No timeline begins while required access, documentation, approvals or test data remain outstanding.

## 9. Fee and payment

**Published reference pilot fee:** €99 equivalent for the defined scope.  
**Contract fee and currency:** [state fixed amount and contract currency before signature].  
**Exchange-rate source and date/rule (if applicable):** [complete before signature].  
**Payment timing:** [complete before signature].  
**Settlement method, receiving bank and fee allocation:** [confirm exact accepted corridor before signature].  
**Invoice / tax treatment:** [confirm applicable treatment and details with the provider's accountant before signature].

No additional work or fee is authorised unless both parties agree a written change.

## 10. Confidentiality, data handling and retention

- Approved data categories: [synthetic / sanitised test data only].
- Approved export fields and matching rule (if CSV reconciliation is included): [list].
- Confirmation that source identifiers have been pseudonymised before transfer: [yes / no].
- Approved transfer channel: [secure channel].
- Approved evidence storage: [exact location, access controls and access list].
- Processing / storage jurisdiction and any third-party services or subprocessors: [list; client approval where required].
- Approved recipient(s) and report-transfer channel: [list].
- Incident contact and notification route: [name / secure contact route].
- Confidentiality terms or NDA: [reference / attach if required].
- Retention period: [complete].
- Deletion confirmation: [process, categories, target date and evidence/log].
- Backup / version-history limitations and exceptions: [describe; do not promise deletion from backups unless verified].

Do not include credentials, full card numbers or live customer data in test reports or source control. Any expanded personal-data processing requires a separate review and suitable terms before access. No client file or secret may be transferred until the provider has verified the workstation baseline and the parties have approved the actual transfer and storage method. If these conditions are not met, work does not start.

## 11. Change control

Any change to systems, endpoints, scenarios, test window, environment, deliverables or fee must be recorded and approved in writing by both parties before the changed work begins.

## 12. Legal terms requiring completion

Before signature, add/review:
- governing law and dispute forum;
- confidentiality and permitted use of client materials;
- intellectual property and reuse of generic test tooling;
- liability cap, exclusions and insurance position;
- cancellation, suspension and refund terms;
- data protection roles, retention, breach notification and cross-border transfer terms;
- invoice, tax and payment mechanics.

**Client approval:** [name / title / signature / date]  
**Service Provider approval:** [name / signature / date]