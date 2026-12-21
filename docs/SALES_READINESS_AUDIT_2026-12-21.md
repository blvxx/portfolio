# blvxx Payment Integration Assurance — Sales Readiness Audit

**Audit date:** 2026-12-21  
**Scope:** public service pages, QA demonstration, delivery kit, prospect register and first-sale operating gates.  
**Result:** technically presentable; not yet cleared to accept a cross-border payment or start a client engagement.

## Executive status

| Area | Result | Evidence / remaining work |
|---|---|---|
| English and Russian offer pages | PASS | Both service pages and two standalone printable checklists (23 technical checks + 4 release gates) were fetched successfully from GitHub Pages. |
| Synthetic integration demo and export reconciliation | PASS | Webhook fixture plus a read-only CSV reconciliation CLI. The CLI reports missing/duplicate records, amount/currency mismatches, currency-separated totals, and produces JSON, Markdown and self-contained HTML. 65 pytest tests and 2 UI E2E tests passed; the demo uses synthetic data only. The offline webhook simulator applies a bounded generic retry classification (selected 408/425/429/5xx statuses, max three attempts), ignores stale payment-state events, and rejects state regressions. A standalone generic HMAC-SHA256 helper validates raw-body signatures and timestamp tolerance but is not wired into the scenario runner. |
| Portfolio CI validation | PASS | Workflow `50794862322`: page/navigation/sitemap validation and PowerShell sync validation both completed successfully after the latest bilingual page updates. |
| QA repository inventory CI | PASS | Workflow `50794314058` completed successfully. |
| Delivery documents | PASS WITH OPEN FIELDS | English and Russian intake, SOW and report templates, sales kit and execution runbook exist; commercial/legal placeholders must be completed per client. |
| CIS prospect list | PASS WITH CORRECTIONS | Eight technical-fit records remain. The stale 2dev.kz lead was removed, Alashed IT added, INNASOFT's published personal Gmail was flagged for confirmation, and ePay's unverified direct email/phone were removed in favour of its current contact form. Buying intent and permission are not established. |
| Payment and tax onboarding | BLOCKED | Contracting identity, tax treatment, invoice currency, payment corridor and bank acceptance have not been independently confirmed. |
| First paid pilot | NOT YET ACHIEVED | No paid client delivery or commercial validation is claimed. |

## Technical review

### Public offer pages

- [English page](https://blvxx.github.io/portfolio/integration-qa.html)
- [Russian page](https://blvxx.github.io/portfolio/integration-qa-ru.html)

Both pages target integration agencies and small fintech/SaaS teams. They describe the same fixed scope: one integration, one critical flow, up to eight scenarios, one authorised sandbox/staging environment, a written evidence-backed report and a handover review up to 30 minutes. The €99 equivalent is a reference fee; invoice currency, payment route and tax treatment remain subject to written agreement. A CSV export comparison is optional, capped at one pseudonymised export pair of up to 5,000 rows per file and only under a one-row-per-payment matching rule.

The pages are static and use email links rather than a web form or embedded checkout. There is no live booking/payment workflow. Do not describe the offer as “online checkout ready”.

### Synthetic demo

The fixture and code in [QA Engineering Labs](https://github.com/blvxx/qa-engineering-labs/tree/main/fintech-qa-platform/scenarios/webhook-reconciliation) agree:
- six deliveries and five unique webhook events;
- one identical duplicate suppressed without another sync;
- sequence 1 `authorized` advances to sequence 3 `captured`; a delayed sequence 2 `authorized` event is ignored without a second sync or state rollback;
- a newer event sequence that attempts to move the configured linear state backwards is rejected;
- one simulated HTTP 503 followed by a successful 201 retry;
- one intentionally seeded provider-to-ledger difference of 100 minor RUB units (1.00 RUB);
- report status `ATTENTION_REQUIRED` because the fixture deliberately contains that mismatch.

The original webhook script uses local files and Python's standard library. The additional CSV tool reads only pre-pseudonymised exports; it never connects to payment rails, a bank, database or API and does not modify source records. It creates JSON, Markdown and a self-contained HTML report with no external assets, and its tests verify currency separation, missing/duplicate records, ID redaction and HTML escaping. The published demo and sample report are synthetic, not evidence of a live PSP, bank, client or production integration. Generated report directories are ignored by Git; real client artefacts must live in an approved private workspace.

### Generic HMAC signature helper

A separate HMAC-SHA256 utility verifies the exact raw request body plus timestamp, compares digests with `hmac.compare_digest`, and enforces a timestamp window. Its tests use synthetic keys and payloads only. The helper is not connected to the webhook demo or to any provider; a real engagement still requires provider-specific header/canonicalisation rules, key rotation, and durable replay protection.

### CI evidence and unrelated status

- Portfolio page validation, navigation and sitemap checks passed after the checklist pages were added in GitHub Actions run [50794862322](https://github.com/blvxx/portfolio/actions/runs/50794862322).
- FinTech QA workflow [#50807573634](https://github.com/blvxx/qa-engineering-labs/actions/runs/50807573634) passed all 65 pytest tests, both UI E2E tests, and all three quality / Compose / browser jobs after the scenario catalogue, bounded retry, out-of-order state-event and HMAC helper updates. It uploaded webhook and CSV reconciliation evidence artifacts, including the HTML report.
- QA project inventory integrity passed in run [50794314058](https://github.com/blvxx/qa-engineering-labs/actions/runs/50794314058).
- GitHub Actions in the QA repository now use Node 24-compatible major releases; the latest quality job log contains no Node 20 deprecation warning.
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

## Follow-up audit — Phase 0 execution (21 December 2026)

The public service name is now blvxx Payment Integration Assurance across the EN/RU service pages, product positioning, sales kit, client-facing QA README and delivery documents. The English service page's shared navigation, skip link and footer are now English. The identified literal \n formatting defects were corrected across the commercial Markdown documents and templates.

Portfolio validation was expanded to include the English/Russian service pages and both release checklists. It now checks expected html lang, rejects Cyrillic text on the English service page, and includes the pages in local-link, anchor and sitemap validation. Portfolio validation #50794663921 passed. FinTech QA #50794165833 passed its quality, Compose smoke/recovery and browser E2E jobs. QA inventory #50795041789 passed.

Still open: GitHub repository About/Website metadata has not been changed. The blvxx/portfolio Homepage field currently points to the GitHub profile, and blvxx/qa-engineering-labs points to the retired qa-engineering-portfolio URL. Both should be set to https://blvxx.github.io/portfolio/. The available GitHub connector can update repository files but does not expose a repository metadata write operation. A narrow-screen visual check and a real contact-channel check also remain manual. No payment corridor, paid customer, production integration or client case is claimed.


## Security and data handling follow-up — 21 December 2026

Published:
- [Security & Data Handling (EN)](https://blvxx.github.io/portfolio/security-data-handling.html) and [RU](https://blvxx.github.io/portfolio/security-data-handling-ru.html).
- [Client Data Handling Runbook](CLIENT_DATA_HANDLING_RUNBOOK.md).
- [Security Readiness Checklist (EN)](SECURITY_READINESS_CHECKLIST.md) and [RU](SECURITY_READINESS_CHECKLIST_RU.md), including read-only Windows PowerShell checks.
- Updated EN/RU SOW templates, client intake forms, execution runbook, README and AGENTS.md to make the security no-start gate explicit.

Verification boundary:
- The public pages and operational documents describe required boundaries; they do not prove that the operator's workstation is configured securely.
- Device encryption, endpoint protection, Windows updates, firewall, screen lock, MFA, password manager, secure transfer channel, private storage and backup behaviour are not yet verified.
- No client files, secrets, production credentials or personal customer data are accepted until these controls are checked and the engagement-specific route, storage location, retention, deletion and incident contacts are agreed in writing.
- NDA/DPA/SOW legal review and the specific tax/banking/cross-border transaction review remain open.
- No GDPR compliance, security certification, secure upload portal or approved subprocessor is claimed.

Portfolio validation [#50801665115](https://github.com/blvxx/portfolio/actions/runs/50801665115) passed on the commit containing the new EN/RU pages and expanded page/language checks. Pages deployment [#50801665260](https://github.com/blvxx/portfolio/actions/runs/50801665260) completed successfully for that published page set.
