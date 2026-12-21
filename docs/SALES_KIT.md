# blvxx Payment Integration Assurance — Sales Kit

**Status:** technically ready for qualified discovery and demonstration; not yet cleared for cross-border payment acceptance and not commercially validated.  
**Public pages:** [Service EN](https://blvxx.github.io/portfolio/integration-qa.html) · [Услуга RU](https://blvxx.github.io/portfolio/integration-qa-ru.html) · [Release checklist EN](https://blvxx.github.io/portfolio/payment-integration-checklist.html) · [Чек-лист RU](https://blvxx.github.io/portfolio/payment-integration-checklist-ru.html) · [Security & data handling EN](https://blvxx.github.io/portfolio/security-data-handling.html) · [Безопасность и данные RU](https://blvxx.github.io/portfolio/security-data-handling-ru.html)  
**Evidence:** [QA lab](https://github.com/blvxx/qa-engineering-labs/tree/main/fintech-qa-platform) · [webhook scenario](https://github.com/blvxx/qa-engineering-labs/tree/main/fintech-qa-platform/scenarios/webhook-reconciliation) · [CSV reconciliation CLI](https://github.com/blvxx/qa-engineering-labs/blob/main/fintech-qa-platform/scripts/reconcile_exports.py) · [HTML sample report](https://github.com/blvxx/qa-engineering-labs/blob/main/fintech-qa-platform/samples/export-reconciliation-example.html) · [Markdown sample report](https://github.com/blvxx/qa-engineering-labs/blob/main/fintech-qa-platform/samples/export-reconciliation-example.md) · [HookStorm](https://github.com/blvxx/HookStorm)

## 1. Offer in one sentence

Independent, evidence-based QA of one authorised sandbox/staging payment or API integration, focused on duplicate events, retries, failure recovery and data reconciliation.

## 2. First customer profile

Prioritise small and mid-sized software agencies, integration studios and product teams that:
- deliver payment, ERP/CRM, accounting or marketplace integrations;
- have a release, handover or post-incident verification need;
- can provide an authorised non-production environment and sanitised test data;
- need an independent QA check without hiring a full-time QA engineer.

A good initial partner is a development agency that wants an external QA check before handing an integration to its own client. Payment providers and large banks are a secondary segment because vendor onboarding and procurement may be longer.

## 3. Fixed-scope introductory pilot

| Item | Included |
|---|---|
| Price | €99 reference fee for the defined pilot; contract amount, invoice currency, any conversion rule and tax treatment must be stated in writing before acceptance |
| Systems | One integration between two systems |
| Business scope | One critical end-to-end business flow |
| Test design | Up to 8 focused scenarios |
| Environment | One client-authorised sandbox or staging environment |
| Data comparison | Optional read-only comparison of one pseudonymised provider export and one ledger export, up to 5,000 rows per file, only where the agreed one-row-per-payment rule applies |
| Delivery | Client-ready self-contained HTML report plus JSON/Markdown evidence, findings, residual risks and next steps |
| Handover | One remote review of up to 30 minutes |
| Target turnaround | Up to 3 business days after scope, access and data are ready |

The €99 is the published reference price for the stated scope. Before the client accepts, agree the contract currency, invoice/settlement currency, exchange-rate source/date (if conversion is used), applicable tax treatment, payment route and who bears bank/intermediary fees. Do not promise EUR, local-currency settlement or a payment method until the receiving bank confirms the exact corridor.

The CSV utility requires pre-pseudonymised identifiers, agreed matching rules and a private local workspace. The pilot limit is one export pair with up to 5,000 rows in each file; split journal lines, fees, refunds and partial captures require a separate mapping/scope. It does not repair records or connect to live payment systems. See [CSV reconciliation safety and format](https://github.com/blvxx/qa-engineering-labs/blob/main/fintech-qa-platform/docs/export-reconciliation.md).

### Explicit exclusions

No production transactions or writes; no testing without written authorisation; no code implementation or remediation; no penetration/load testing; no PCI DSS audit or regulatory certification; no 24/7 monitoring or SLA; no raw card data, production secrets or real customer personal data.

## 4. Deliverables

1. Agreed scope and list of permitted test actions.
2. Scenario matrix: preconditions, input, expected result and observed result.
3. Execution evidence: timestamps, redacted request/response fragments and correlation identifiers where available.
4. Findings register: ID, severity, impact, reproduction steps and supporting evidence.
5. Residual-risk and next-action summary.
6. Handover discussion up to 30 minutes.

The CSV tool creates self-contained HTML, Markdown and JSON files. Use the [client report template](CLIENT_REPORT_TEMPLATE.md) for the engagement-level narrative and the [pilot execution runbook](PILOT_EXECUTION_RUNBOOK.md) for safe delivery.

A pilot can legitimately conclude with no defects found. Never market a clean result as proof that the integration is defect-free.

## 5. Discovery questions

Ask these before quoting anything beyond the fixed pilot:
- Which payment provider or upstream system is involved?
- Which application, ledger, ERP or CRM receives the event?
- What is the one business flow that must be reliable?
- Is there an authorised sandbox/staging environment?
- Are API/webhook docs and expected business rules available?
- Can the client provide synthetic or redacted test data?
- What is the desired decision: release readiness, incident diagnosis, handover evidence or regression check?
- Who can confirm written authority and approve the scope?

Use [CLIENT_INTAKE.md](CLIENT_INTAKE.md) and the [Client Data Handling Runbook](CLIENT_DATA_HANDLING_RUNBOOK.md). The [public data-handling page](https://blvxx.github.io/portfolio/security-data-handling.html) explains why no client files or credentials are accepted until an approved transfer/storage method and the workstation security baseline are verified. For export reconciliation, also establish the matching key, currency rules, fees/refunds/split-entry handling and whether one row per payment is valid. Do not ask for API secrets, full card numbers or production customer data in discovery.

## 6. Qualification rules

**Proceed** only when there is a specific integration, a reproducible test boundary, client authority, a non-production environment and safe test data.

**Pause / decline** when:
- the customer asks for unapproved production probing or writes;
- only live card/customer data is available;
- the client cannot prove authority over the target environment;
- the requested scope exceeds the pilot but the client will not agree a revised written scope;
- the client expects certification, a penetration test, remediation or an SLA under this offer.

## 7. Positioning and honest proof

Use the synthetic demo to show methodology, not as a client case study. The public example demonstrates:
- duplicate delivery suppression;
- recovery from a simulated HTTP 503 with a successful retry;
- a deliberately seeded 1.00 RUB provider-to-ledger mismatch;
- a generated JSON/Markdown report and automated tests.

Always say this is synthetic/local execution. Do not claim a live PSP integration, paid client, production deployment, client outcome, testimonial or commercial validation unless it has actually happened and can be evidenced.

## 8. Suggested partner conversation

Start by asking whether the company accepts external QA/engineering partner proposals and whether it is appropriate to send a one-page service description. Only send a promotional email after the recipient has requested it or explicitly agreed to receive it. Record the permission, person, date, channel and allowed address in the consent log before sending.

Suggested verbal opener:

> Здравствуйте. Подскажите, пожалуйста, рассматриваете ли вы внешних QA-партнёров для проверки платёжных/API-интеграций перед релизом или передачей проекта заказчику? У меня есть небольшой фиксированный пилот с проверками webhook-дублей, повторов после ошибок и сверки данных. Могу ли я отправить краткое описание на подходящий адрес?

If the answer is no, thank them and do not follow up with a promotional message.

## 9. Sales pipeline stages

1. **Research:** technical fit and public source recorded.
2. **Permission requested:** a human contact has been approached through an appropriate channel; no marketing email sent.
3. **Opt-in recorded:** explicit permission to send the service description is documented.
4. **Discovery:** business flow and test boundary understood.
5. **Qualified:** scope, authority, sandbox, data and payment route are viable.
6. **Proposal sent:** written scope and commercial terms sent after permission.
7. **Won / scheduled:** accepted scope and payment arrangements confirmed.
8. **Delivered:** evidence/report/handover completed.
9. **Feedback:** request permission before publishing any quote, logo or case study.

## 10. Metrics for the first 30 days

Track the number of permissioned conversations, qualified discovery calls, proposals, paid pilots, delivery time, scope overruns, and client feedback. Do not use email volume or opens as the primary success metric. The first commercial milestone is one paid and safely delivered pilot—not a large unqualified lead list.

## 11. Product positioning and next offer

- [Product positioning](PRODUCT_POSITIONING.md) defines the primary agency buyer, fixed-scope pilot and follow-on offers.
- [30-day go-to-market plan](GO_TO_MARKET_30_DAYS.md) defines the buyer validation experiment and weekly success metrics.
- A reusable regression pack and CI integration are follow-on work, not included in the €99 pilot. Scope them only after a pilot confirms the customer's need.

## 12. Launch gates still requiring owner input

- Complete [CROSS_BORDER_SALES_CHECKLIST.md](CROSS_BORDER_SALES_CHECKLIST.md) for the actual contracting party, client country and receiving-bank route.
- Confirm the provider's contracting identity, tax regime, tax classification of the QA service and correct invoice wording with an accountant.
- Confirm that the receiving bank accepts the named sender bank, country, currency and payment purpose; identify any correspondent banks and screening requirements.
- Prepare an NDA or confidentiality terms where the client requires them.
- Agree the applicable contract jurisdiction and liability wording with qualified counsel.
- Publish a privacy notice with the correct data-controller details before collecting personal data through a web form.
- Decide retention/deletion periods for client artefacts and evidence.
- Keep a written authorisation from each client before any test execution.

This file is an operational sales playbook, not legal, tax or accounting advice.