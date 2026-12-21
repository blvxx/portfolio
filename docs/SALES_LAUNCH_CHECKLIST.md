# First-Sale Readiness — blvxx Payment Integration Assurance

**Current stage:** technically ready for qualified discovery and demonstration; payment acceptance and cross-border contracting remain blocked until the provider-specific tax, bank and legal gates are closed.  
**Primary segment:** software integration agencies and small product teams in CIS countries outside the Russian Federation.

## Product and proof

- [x] Narrow service offer: one integration, one flow, up to 8 scenarios.
- [x] Published reference price: €99 for the defined scope.
- [ ] Confirm invoice/settlement currency, any exchange-rate rule and applicable tax treatment before issuing the first offer.
- [x] Explicit sandbox/staging-only boundary.
- [x] Clear exclusions and client authorisation requirements.
- [x] English landing page: [integration-qa.html](https://blvxx.github.io/portfolio/integration-qa.html).
- [x] Russian landing page: [integration-qa-ru.html](https://blvxx.github.io/portfolio/integration-qa-ru.html).
- [x] Free printable release checklists: [EN](https://blvxx.github.io/portfolio/payment-integration-checklist.html) · [RU](https://blvxx.github.io/portfolio/payment-integration-checklist-ru.html); both fetched successfully from GitHub Pages.
- [x] Verified the Russian and English service pages render on GitHub Pages.
- [x] Synthetic webhook reconciliation demo and automated report generation.
- [x] Latest FinTech CI: [run 50794165833](https://github.com/blvxx/qa-engineering-labs/actions/runs/50794165833) — 39 pytest tests, 2 UI E2E, Compose smoke/recovery; all jobs passed.
- [x] Latest portfolio validation: [run 50794663921](https://github.com/blvxx/portfolio/actions/runs/50794663921) — page, navigation and sitemap validation passed.
- [x] Local read-only provider-to-ledger CSV reconciliation CLI: missing/duplicate rows, amount/currency mismatches, separate currency totals and privacy-safe row references. Pilot boundary: one pseudonymised export pair, up to 5,000 rows per file, one row per payment ID.
- [x] Self-contained HTML report generation, tested for escaping and with no external assets or network calls.
- [x] CSV reconciliation included in FinTech CI with a separate downloadable synthetic report artifact.
- [x] Public QA source and HookStorm links.
- [x] Public statement distinguishes synthetic demo from client work.

## Delivery kit

- [x] [Sales kit](SALES_KIT.md).
- [x] [Product positioning and offer ladder](PRODUCT_POSITIONING.md).
- [x] [30-day go-to-market validation plan](GO_TO_MARKET_30_DAYS.md).
- [x] Public checklist pages validated by Portfolio Actions [run 50794663921](https://github.com/blvxx/portfolio/actions/runs/50794663921).
- [x] [30-day go-to-market validation plan](GO_TO_MARKET_30_DAYS.md).
- [x] [Client intake checklist](CLIENT_INTAKE.md).
- [x] [Pilot statement-of-work template](PILOT_SOW_TEMPLATE.md).
- [x] [Client report template](CLIENT_REPORT_TEMPLATE.md).
- [x] [Pilot execution runbook](PILOT_EXECUTION_RUNBOOK.md).
- [x] [Русская версия SOW](PILOT_SOW_TEMPLATE_RU.md), [анкета клиента](CLIENT_INTAKE_RU.md) и [шаблон отчёта](CLIENT_REPORT_TEMPLATE_RU.md).
- [x] [CIS prospect register](CIS_PROSPECTS.md).
- [x] [Permission-based outreach playbook](OUTREACH_PLAYBOOK.md).

## Market and outreach

- [x] Prioritised CIS markets outside RF.
- [x] 8 prospects have current official public contact routes and documented technical-fit rationales; the stale 2dev.kz record was removed and replaced with Alashed IT.
- [ ] Requalify need, budget and external-partner fit with a human contact; technical fit is not purchase intent.
- [ ] Obtain explicit permission before sending any promotional email; a public company mailbox is not consent.
- [ ] Record consent before sending a service description.
- [ ] Complete discovery with at least one qualified prospect.
- [ ] Secure first paid pilot and record the actual outcome.

## Cross-border setup — owner action required

- [ ] Complete [Cross-Border Sales Checklist](CROSS_BORDER_SALES_CHECKLIST.md) for the actual provider, client country, banks and payment route.
- [ ] Confirm contracting identity, tax regime, VAT/service classification and invoice wording with a qualified Russian accountant.
- [ ] Confirm the receiving bank accepts the named client country, client bank, currency and payment purpose; screen all intermediaries.
- [ ] Determine whether the provider or individual owner has tax-residence / establishment obligations in another country; do not infer this from IP registration or current IP address.
- [ ] Check the recipient country's direct-marketing rules before initiating any systematic outreach.

## Business and legal operations — owner action required

These details cannot safely be invented from the public engineering portfolio:
- [ ] Publish or provide the correct provider legal details in the appropriate client-facing documents after confirming the legal and privacy requirements that apply.
- [ ] Complete final contract language for governing law, liability, cancellation, confidentiality and data protection.
- [ ] Decide where client artefacts are stored and retention/deletion period.
- [ ] Publish a privacy notice with accurate controller details before adding a data-collecting web form or non-essential tracking.
- [ ] Confirm whether a professional liability policy or other client procurement requirement applies.

Do not sign a statement of work with placeholders still present. Do not accept client data or credentials before the written safety and data-handling conditions are agreed.

## Definition of first sale

A first sale is complete only when:
1. a qualified customer approves the exact written scope;
2. authority, environment and safe test data are confirmed;
3. payment and invoice terms are agreed and the required payment condition is satisfied;
4. the pilot is executed within scope;
5. the client receives the report and handover;
6. the engagement is recorded honestly as a paid client delivery.

A public GitHub demo, CI pass, prospect list or email draft is not a sale.