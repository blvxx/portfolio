# 30-Day Go-to-Market Validation Plan

**Goal:** validate whether agencies in CIS countries outside Russia will pay for an independent payment/API integration QA pilot. This is an experiment, not a revenue guarantee.

## Priority segment

Start with software/integration agencies, not large payment providers. The most direct buyer is a founder, CTO or delivery manager who owns a customer handover and can approve a small external QA engagement.

### First account set

1. SmartBPO — Uzbekistan: Payme/Click, 1C, OFD and CRM integration work.
2. INNASOFT — Uzbekistan: Payme billing, payment allocation and 1C/ERP work. The current website publishes a personal Gmail contact; verify it is an appropriate business channel.
3. Alashed IT — Kazakhstan: Kaspi Pay, Halyk, Forte, CloudPayments, 1C and API/middleware integration. It already describes its own testing and monitoring; qualify external second-pass need rather than assume it buys QA.
4. REACTOR IT — Uzbekistan: payment software and gateway integration; test whether they use external QA or delivery partners.
5. CodeOrigins — Armenia: mature API integration practice; position as peer/overflow partner, not as a buyer that obviously lacks QA.

Keep Crystal Spring, PayX and ePay as secondary strategic prospects because they are payment/fintech organisations and may have longer procurement or vendor checks.

The editable records and source links are in [CIS_PROSPECTS.md](CIS_PROSPECTS.md) and [cis-prospect-pipeline.csv](cis-prospect-pipeline.csv). Recheck contact and payment route before approaching each account.

## Public trust resource\n\nUse the [English payment integration checklist](https://blvxx.github.io/portfolio/payment-integration-checklist.html) or [Russian version](https://blvxx.github.io/portfolio/payment-integration-checklist-ru.html) as a useful non-promotional resource when an appropriate contact asks for technical context. It is not a lead-capture form and should not be used to justify unsolicited mass outreach.\n\n## Week 1 — qualify the pain

- Re-read each official integration/service page and identify one product-specific integration.
- Identify the role that owns delivery/handover; do not guess a personal email from a domain pattern.
- Choose one appropriate lawful introduction channel for each company.
- Ask whether they ever use external integration QA or an overflow QA partner.
- Ask permission before sending a promotional one-page offer where required.
- Record the response and exact permission scope.

Do not send mass unsolicited email or attach files before permission. The public prospect list is a research pipeline, not a marketing distribution list.

## Week 2 — discovery

For each interested contact, establish:
1. one specific provider/upstream system and receiving system;
2. one business flow;
3. the current trigger (release, handover, new provider, incident or reconciliation issue);
4. whether the client has sandbox/staging and test data;
5. the authority and stop-contact for the test window;
6. how provider and internal records are matched;
7. a viable, screened payment and invoice route.

Do not request credentials, full card numbers or production customer data during discovery.

## Week 3 — scoped proposal

Send a written scope only after the contact has asked for it or permission is recorded and the relevant marketing rules allow it.

The proposal should contain:
- one integration, one flow and up to eight agreed scenarios;
- environment and permitted actions;
- exclusions and stop conditions;
- deliverables and target turnaround;
- reference fee of €99 equivalent, with contract/payment currency and taxes clarified separately;
- acceptance, confidentiality, data retention and evidence-transfer terms.

Do not begin work based on a chat message that does not establish authority and scope.

## Week 4 — execute and learn

If a paid pilot is won:
- use a private workspace;
- pseudonymise identifiers and remove unnecessary data;
- execute only approved sandbox/staging tests;
- deliver the report and handover;
- record actual hours, findings, client decisions and feedback;
- ask separately for permission before publishing any result or testimonial.

If no pilot is won, do not claim market validation. Classify why: no need, no budget, no authority to buy, no sandbox, payment route unavailable, price mismatch, trust gap or wrong buyer.

## Stop / pivot rules

- If the agency has no external QA use case, move to the next qualified account rather than push.
- If discovery reveals the buyer only needs a one-time financial export comparison, offer the reconciliation scope rather than a webhook-heavy package.
- If customers ask for automated tests and CI ownership, scope that as a separate regression-pack project.
- If the payment route cannot be accepted by both parties' banks or providers, do not improvise or route around restrictions.
- If 10 genuinely qualified conversations produce no paid pilot, revisit the segment and offer before expanding lead volume.

## Weekly dashboard

| Metric | What it tells us |
|---|---|
| Qualified human contacts | Whether we reached a buyer-relevant role |
| Permissioned conversations | Whether the channel/offer was relevant |
| Discovery calls | Whether a concrete business problem exists |
| Qualified scopes | Whether the client has authority, sandbox, data and payment path |
| Proposals | Whether the buyer considers the problem worth paying for |
| Paid pilots | Actual demand validation |
| Delivery hours / effective rate | Whether the price is sustainable |
| Follow-on request | Whether the pilot solved a problem valuable enough to continue |

The primary outcome is one paid and safely delivered pilot with a clear reason the customer would buy again. The secondary outcome is a documented no-go reason that improves the next iteration.
