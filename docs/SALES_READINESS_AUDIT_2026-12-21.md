# Fintech Support & QA — Sales Readiness Audit

**Audit date:** 2026-12-21  
**Scope:** public service pages, QA demonstration, delivery kit, prospect register and first-sale operating gates.  
**Result:** technically presentable; not yet cleared to accept a cross-border payment or start a client engagement.

## Executive status

| Area | Result | Evidence / remaining work |
|---|---|---|
| English and Russian offer pages | PASS | Both pages were fetched successfully from GitHub Pages; language, metadata, scope and price are present. |
| Synthetic integration demo | PASS | Reproducible local scenario, JSON/Markdown report and five focused tests. No real payment provider or client environment is connected. |
| Portfolio CI validation | PASS | Workflow `50755117325`: page/navigation/sitemap validation and PowerShell sync validation both completed successfully. |
| QA repository inventory CI | PASS | Workflow `50750664871` completed successfully. |
| Delivery documents | PASS WITH OPEN FIELDS | English and Russian intake, SOW and report templates, sales kit and execution runbook exist; commercial/legal placeholders must be completed per client. |
| CIS prospect list | PASS WITH CORRECTIONS | Eight public technical-fit records remain after re-verification. One stale domain was removed and replaced. Buying intent and permission are not established. |
| Payment and tax onboarding | BLOCKED | Contracting identity, tax treatment, invoice currency, payment corridor and bank acceptance have not been independently confirmed. |
| First paid pilot | NOT YET ACHIEVED | No paid client delivery or commercial validation is claimed. |

## Technical review

### Public offer pages

- [English page](https://blvxx.github.io/portfolio/integration-qa.html)
- [Russian page](https://blvxx.github.io/portfolio/integration-qa-ru.html)

Both pages describe the same fixed scope: one integration, one critical flow, up to eight scenarios, one authorised sandbox/staging environment, written evidence-backed report and a handover review up to 30 minutes. The €99 price is visible on both pages. Tax, invoice and payment details are correctly left to written agreement before work begins.

The pages are static and use email links rather than a web form or embedded checkout. There is no live booking/payment workflow. Do not describe the offer as “online checkout ready”.

### Synthetic demo

The fixture and code in [QA Engineering Labs](https://github.com/blvxx/qa-engineering-labs/tree/main/fintech-qa-platform/scenarios/webhook-reconciliation) agree:
- four deliveries and three unique webhook events;
- one identical duplicate suppressed without another sync;
- one simulated HTTP 503 followed by a successful 201 retry;
- one intentionally seeded provider-to-ledger difference of 100 minor RUB units (1.00 RUB);
- report status `ATTENTION_REQUIRED` because the fixture deliberately contains that mismatch.

The script uses local files and Python's standard library. The test suite checks duplicate suppression, retry, reconciliation, conflicting replay rejection and report scope wording. The published demo is not evidence of a live PSP, bank, client or production integration. Generated report directories are now ignored by Git, and the public QA README explicitly prohibits storing client payloads, secrets or customer evidence in this repository; real client artefacts must live in an approved private workspace.

### CI evidence and unrelated status

- Portfolio page validation and public repository sync tests passed in GitHub Actions run [50755117325](https://github.com/blvxx/portfolio/actions/runs/50755117325).
- QA project inventory integrity passed in run [50750664871](https://github.com/blvxx/qa-engineering-labs/actions/runs/50750664871).
- The separate `dada-cloud/build` status previously reported a failure for the Telegram Business Assistant deployment. It is not the portfolio page validator or Fintech QA workflow and should not be represented as a Fintech QA failure.

## Prospect list corrections

The prospect register and CSV pipeline were rechecked against current public pages on 2026-12-21.

- The old `2dev.kz` lead was removed: the domain now resolves to an unrelated securities brokerage, not the software developer previously described. Do not contact the current domain owner as the old lead.
- Alashed IT was added in its place. Its official integration page lists Kaspi Pay, Halyk, Forte, CloudPayments, 1C and API/middleware work. This is a possible external second-pass/overflow QA partner, not a confirmed buyer.
- CodeOrigins has a technically mature API integration practice; classify it as a peer/overflow partnership candidate rather than assume it needs to purchase QA.
- SmartBPO, INNASOFT, REACTOR IT, Crystal Spring, PayX and ePay remain plausible technical-fit prospects based on official published information.

Files:
- [CIS prospect register](CIS_PROSPECTS.md)
- [Editable pipeline CSV](cis-prospect-pipeline.csv)

Every row remains at research stage. No marketing permission is recorded and no CIS outreach is marked as sent.

## Commercial and legal gates

These items are not defects in the demo code, but they prevent a responsible “ready to take payment” claim:

1. Complete the provider's exact legal name, registration/tax identifiers, address and signing authority in the contract and invoice. Do not publish private registration details without a deliberate decision.
2. Confirm the applicable tax regime and obtain an accountant's written view on the tax classification and place of supply for this precise QA/integration-testing service. A foreign customer alone does not establish a universal VAT result.
3. Confirm the invoice and settlement currency, exchange-rate reference/date if conversion is used, bank details, fees and who bears intermediary-bank charges.
4. Ask the receiving authorised bank to confirm the proposed non-resident payment corridor and the documents it requires for this service and recipient country.
5. Screen the exact client legal entity, receiving bank, correspondent/intermediary banks and payment provider against applicable sanctions. Do not attempt to route around restrictions or use crypto as a workaround.
6. Finalise the SOW: parties, governing law/forum, one authorised environment, allowed actions, acceptance/delivery, payment conditions, tax wording, confidentiality, data retention/deletion, liability and change control.
7. Agree a private workspace and secure transfer channel before accepting any client payload or credentials. Client artefacts must not be committed to this public repository.
8. Check the rules that apply to the provider's actual place of establishment and the recipient country before promotional outreach. Publicly listed email addresses are not proof of consent.

## Do not claim yet

- a paying client, client case study, testimonial or production deployment;
- a live integration with a payment gateway, bank or PSP;
- guaranteed defect detection, security certification or PCI DSS compliance;
- universal availability of EUR or local-currency settlement;
- an ability to accept any CIS bank transfer before the specific corridor is checked.

## Final readiness decision

**Suitable now:** show the public demo, discuss the service, request permission to send a service description, and conduct a non-sensitive discovery call.

**Not yet suitable:** sign the current SOW template with placeholders, accept client secrets/data, promise a particular settlement rail or start paid execution before all commercial, tax, bank and authorisation gates are completed.

This is an operational engineering audit, not legal, tax, accounting or sanctions advice.