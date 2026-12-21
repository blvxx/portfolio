# Cross-Border Sales Checklist — blvxx Payment Integration Assurance

Use this before accepting a project from a client in another country. It is an operations checklist, not legal, tax, banking or sanctions advice.

## 1. Contracting identity

- [ ] Exact legal contracting party is named in the offer, SOW and invoice.
- [ ] Registration number, tax ID and registered address are checked against the official register.
- [ ] Person signing the agreement has authority for the client and provider.
- [ ] Contract language and controlling-language clause are agreed.
- [ ] Governing law, dispute forum, service acceptance and electronic-signature process are agreed.
- [ ] Any personal registration details are shared only where required for contracting/invoicing, not placed in public GitHub files by default.

## 2. Tax and invoice

- [ ] Provider's tax regime and current VAT status have been confirmed with an accountant.
- [ ] The actual service description is classified for tax purposes; do not infer place of supply solely from the client's country or the word “export”.
- [ ] Invoice currency and settlement currency are stated separately if they differ.
- [ ] Exchange-rate source and date/rule are stated if the amount is converted.
- [ ] Tax is shown in the way required for the provider's regime and the applicable rules.
- [ ] Invoice description matches the actual service and the SOW (for example: authorised sandbox API/webhook integration testing and evidence report).
- [ ] Contract, invoice, report/acceptance evidence and bank payment reference can be reconciled to the same engagement ID.

### Российский налоговый режим — проверить до выставления счёта

Для ИП на УСН ФНС указывает порог доходов для освобождения от НДС в 20 млн ₽ на 2026 год; превышение дохода за 2025 год или превышение порога в течение 2026 года может повлечь обязанность исчислять НДС с соответствующего момента. С 1 января 2026 года основная ставка НДС в РФ повышена до 22%; для некоторых плательщиков УСН могут применяться специальные ставки 5%/7% без вычетов — применимость зависит от режима и условий конкретного ИП. Не применяй эти цифры к счёту автоматически: сначала уточни свой режим, доход за 2025/2026 годы и налоговую классификацию именно услуги тестирования/QA у бухгалтера.

Официальные источники: [ФНС — изменения налогового законодательства 2026](https://www.nalog.gov.ru/rn77/promo/new2026/) · [ФНС — порог НДС на УСН 20 млн ₽](https://www.nalog.gov.ru/rn77/news/activities_fts/16635360/).

## 3. Bank and settlement corridor

- [ ] The receiving bank confirms it can accept payment from the named country and client bank.
- [ ] Client bank, receiving bank and all known correspondent/intermediary banks are identified.
- [ ] Bank confirms the payment purpose code, narrative, currency and supporting documents.
- [ ] Fees and currency conversion costs are known.
- [ ] Payment route has been screened against applicable sanctions and bank policies.
- [ ] No crypto, nominee, third-party or unrelated account is used as a workaround for restrictions.
- [ ] If a foreign bank or payment account is used, the provider confirms any notification and recurring reporting obligations in the country of tax/FX residence.

## 4. Foreign-trade and documentary evidence

For a Russian resident business, current FNS guidance describes export-contract registration with an authorised bank at or above the equivalent of 10 million RUB under Bank of Russia Instruction 181-I. The threshold is based on the contract's obligations; a framework contract and later amendments must be assessed as a whole. A single small pilot is normally far below the threshold, but the bank's document requirements still apply.

- [ ] Ask the authorised bank whether the contract must be registered and which reporting/document deadlines apply.
- [ ] Keep the executed contract/SOW, invoices, payment notices, delivery report and acceptance evidence.
- [ ] Ask the bank what it accepts as evidence of IT service delivery; do not assume an act is always required or always unnecessary.
- [ ] If the account is held outside the provider's country of FX residence, check notification and quarterly reporting requirements before receiving funds.

References to verify with the bank/accountant:
- [FNS — foreign-currency settlements and contract registration](https://www.nalog.gov.ru/rn77/ip/interest/world_price/foreign_currency/)
- [FNS — currency control and foreign accounts](https://www.nalog.gov.ru/rn77/related_activities/exchange_controls/)
- [Bank of Russia — Instruction 181-I amendments, 7489-U](https://www.cbr.ru/na/?la.Search=181-%D0%98)
- [Bank of Russia — supporting documents for IT service exports](https://www.cbr.ru/Crosscut/LawActs/File/2169)

## 5. Sanctions and recipient-country screening

- [ ] Screen client legal entity and beneficial owners where relevant.
- [ ] Screen client bank, receiving bank, correspondent and payment service providers.
- [ ] Check current EU, UK, US and relevant local measures where the transaction has a jurisdictional nexus.
- [ ] Confirm the banks can support the precise payment purpose; generic “the country is not sanctioned” reasoning is insufficient.
- [ ] Do not structure, split, disguise or reroute payments to evade a transaction ban or bank restriction.

EU measures change frequently. A recent package adopted on 17 December 2026 added transaction bans on further banks and third-country financial institutions, including institutions in Kyrgyzstan. This is not a blanket ban on all payments to all CIS countries: screen the actual named entities and intermediaries each time.

Reference: [Council of the EU — 22nd sanctions package, 17 December 2026](https://www.consilium.europa.eu/en/press/press-releases/2026/12/17/22nd-package-of-sanctions-eu-extends-sanctions-for-three-more-years-and-cuts-off-russia-s-financial-networks-revenue-streams-and-access-to-the-eu/).

## 6. Place of business and outreach

- [ ] Determine where the provider is actually established and where the business is effectively managed.
- [ ] Determine whether the provider or individual owner has tax-residence or permanent-establishment exposure in another country.
- [ ] Apply marketing rules for the sender's establishment and the recipient's country/channel.
- [ ] Do not treat a public company mailbox as opt-in to advertising.
- [ ] Keep the permission record before sending a promotional service description.

For Spain, the AEAT residence tests include presence in Spain for more than 183 days in a calendar year or having the main centre/base of activities or economic interests there. Separately, Spanish LSSI-CE applies to service providers established in Spain; its establishment test looks to where administration and business direction are actually centralised, and its electronic-marketing rule requires prior request or express authorisation. An IP registration in another country does not, by itself, settle those questions.

References:
- [AEAT — individual tax residence in Spain](https://sede.agenciatributaria.gob.es/Sede/en_gb/no-residentes/residencia-personas-fisicas-juridicas/persona-fisica-residente-espana.html)
- [BOE — LSSI-CE Article 2](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758)
- [BOE — LSSI-CE Article 21](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758)

## 7. Start-work gate

Do not start until all of these are done:
- [ ] Signed scope and client authority.
- [ ] Non-production target, permitted endpoints and test window.
- [ ] Sandbox credentials delivered via approved secure channel.
- [ ] Test data sanitised/synthetic.
- [ ] Client stop-contact identified.
- [ ] Fee, tax, invoice currency, settlement bank and payment condition agreed.
- [ ] Retention, deletion and evidence transfer agreed.
- [ ] Written permission for any public case study/testimonial recorded separately.