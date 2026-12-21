# Pilot Execution Runbook

Operational checklist for delivering the €99 blvxx Payment Integration Assurance pilot consistently.

Data-handling control design: [Client Data Handling Runbook](CLIENT_DATA_HANDLING_RUNBOOK.md) · [Security readiness checklist](SECURITY_READINESS_CHECKLIST.md) · [Public client-facing explanation](../security-data-handling.html).

## 0. No-start gate

Do not start until all items are confirmed:
- [ ] Signed/approved scope or equivalent written approval.
- [ ] Client confirms ownership or authority for the named environment and endpoints.
- [ ] Target is sandbox/staging; no production writes or transactions.
- [ ] One integration, one business flow and up to eight scenarios are agreed.
- [ ] Test accounts and sandbox tokens work.
- [ ] API/webhook documentation and expected business rules are available.
- [ ] Synthetic or client-sanitised test data is ready.
- [ ] Rate limits, time window, prohibited actions and stop contact are recorded.
- [ ] Commercial terms, payment route and invoice details are confirmed.
- [ ] Approved secure access and evidence-transfer channels are known and tested with dummy material only.
- [ ] Workstation, account and storage controls in the Security Readiness Checklist have been verified and recorded.
- [ ] Approved private working location, access list, retention deadline, deletion process and incident contact are written in the SOW.
- [ ] Any third-party storage/transfer service or subprocessor is disclosed and approved where required.

If any mandatory item is missing, pause and ask the client to resolve it. Do not improvise permissions. Until the workstation baseline and actual secure transfer/storage method are verified, accept no client files, secrets or customer data.

## 1. Prepare

1. Create an engagement ID and a private working directory.
2. Save the approved scope and scenario matrix outside public source control.
3. Review API/webhook contracts and map the business flow.
4. Identify expected idempotency key, event identity, retry policy and terminal statuses.
5. Define reconciliation keys and amount/currency rules. For CSV comparisons, confirm whether one row per payment exists and how fees, refunds, partial captures and split journal lines are represented.
6. If export reconciliation is agreed, request only the necessary columns and pseudonymise the same identifiers consistently in both exports before the files enter the workspace.
7. Confirm what evidence can be retained and how long.
8. Record a baseline state before running scenarios.

## 2. Execute

For each scenario:
1. Confirm the preconditions and safe test data.
2. Record the scenario ID and start timestamp.
3. Execute only the approved request/event.
4. Capture redacted request/response fragments and correlation identifiers.
5. Verify the resulting state in the agreed read-only way.
6. Compare provider/source values with the target system.
7. Record PASS, FAIL, BLOCKED or NOT RUN, with evidence.
8. Stop immediately if a request would affect production, real funds, real users or an unapproved system.

Do not retry blindly if the outcome is ambiguous. First determine whether the operation may already have completed and use the agreed read-only verification path.

### CSV export reconciliation sub-procedure (only when in scope)

1. Confirm written authorisation and the exact exports and matching rule.
2. Verify the one-row-per-payment assumption; do not treat split accounting lines as duplicates without understanding the client's model.
3. Keep provider and ledger totals separate by currency; never add different currencies into one grand total.
4. Review missing rows, duplicates, amount mismatches and currency mismatches against source rows.
5. The tool report uses PAY-0001-style aliases and row references; keep the original exports in the client's approved private environment only.
6. Never commit source exports or generated client evidence to the public QA repository.

See [export reconciliation documentation](https://github.com/blvxx/qa-engineering-labs/blob/main/fintech-qa-platform/docs/export-reconciliation.md).

## 3. Severity guide

| Severity | Working definition |
|---|---|
| Critical | Confirmed issue can cause unauthorised financial impact, material data corruption or broad service failure in the tested flow. Escalate immediately to the client stop-contact. |
| High | Core business flow is broken or a material transaction/status can be lost or duplicated. |
| Medium | Recoverable inconsistency or error requires manual intervention or can mislead operations. |
| Low | Limited impact, edge-case or usability/diagnostic issue. |
| Observation | Risk or hardening opportunity without a reproduced defect. |

Severity is a testing judgement for this engagement, not a formal risk certification. Agree client-specific severity policy when supplied.

## 4. Report

1. Complete [CLIENT_REPORT_TEMPLATE.md](CLIENT_REPORT_TEMPLATE.md).
2. Link every finding to the scenario and evidence index.
3. Verify totals, statuses, currency and identifiers independently.
4. Remove secrets and unnecessary personal data from all artefacts.
5. State untested paths and unavailable dependencies.
6. Separate reproduced defects from observations and assumptions.
7. Make the recommendation actionable and bounded.

## 5. Handover and closeout

- [ ] Deliver report through the approved channel.
- [ ] Walk the client through results in a call of up to 30 minutes.
- [ ] Record client questions and decisions.
- [ ] Agree any retest or expanded work as a separate written scope.
- [ ] Delete or archive client artefacts according to the agreed retention terms.
- [ ] Do not reuse the client's name, logo, data or result in marketing without separate written permission.
- [ ] Request feedback only after delivery; request a public testimonial separately and do not imply that one is guaranteed.

## 6. Internal quality gate

Before marking the engagement delivered:
- [ ] Every agreed scenario has a result or explicit reason it was not run.
- [ ] All findings are reproducible from the written steps and redacted evidence.
- [ ] The summary agrees with the scenario table.
- [ ] The report does not imply live-provider coverage if the test used a simulator.
- [ ] The report makes no claim of certification, exhaustive coverage or defect-free operation.