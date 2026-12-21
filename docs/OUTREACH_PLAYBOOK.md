# Permission-Based Partner Outreach

This playbook supports the CIS prospect register without treating published contact details as marketing consent.

## 1. Rule before email

The applicable outreach rules depend on the provider's actual place of establishment, the sender's location, the recipient's country and the channel used. If Spanish LSSI-CE applies, Article 21 prohibits promotional email or equivalent electronic messages that were not previously requested or expressly authorised, subject to the existing-customer exception in the law. A public company email address is not, by itself, proof of permission. Do not assume that registering the business in another country resolves the rules where the service is actually established or carried on.

- [BOE — Ley 34/2002, Article 21](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758)
- [AEPD — resolution explaining the prior-consent rule](https://www.aepd.es/documento/e-05089-2021.pdf#page=4)

This playbook is operational guidance, not legal advice. Check applicable rules for the recipient's country and contact channel before running any systematic campaign.

## 2. Permission request — spoken or live conversation

Use only through a channel where the contact is appropriate and lawful:

> Здравствуйте. Подскажите, пожалуйста, рассматриваете ли вы внешних QA-партнёров для проверки платёжных/API-интеграций перед релизом или передачей проекта заказчику? У меня есть небольшой фиксированный пилот с проверками дублей webhook, повторов после ошибок и сверки данных. Могу ли я отправить краткое описание услуги на подходящий адрес?

If they decline, thank them and stop. Do not follow with a promotional message.

## 3. Consent log

Record all of the following before sending the one-page service description:
- company and country;
- contact person's name and role (only if voluntarily provided);
- exact email address the person authorised;
- channel where permission was given;
- date and time (with time zone);
- exact wording or a short factual note describing the permission;
- permitted purpose and any limits;
- whether the recipient later withdrew permission.

A general receptionist response such as “the email is on our website” is not a reliable substitute for the recipient asking for or expressly agreeing to receive promotional information.

## 4. First message after permission

Only after a documented request/opt-in, send a short, personalised note:
- identify yourself and the service clearly;
- say why the offer is relevant to the specific integration capability the company publishes;
- link to the [Russian service page](https://blvxx.github.io/portfolio/integration-qa-ru.html);
- describe the €99 scope accurately;
- offer to scope one sandbox flow;
- include a simple way to say no to further messages.

Do not attach files unless requested. Do not include production screenshots, secrets or client material.

### Email template — only after documented permission

**Subject:** По вашему запросу — описание пилота по проверке платёжных/API-интеграций

Здравствуйте, [имя]!

Вы разрешили отправить краткое описание услуги. Я занимаюсь независимой проверкой API и платёжных интеграций: дубли webhook, повторные запросы после временных ошибок, синхронизация статусов и сверка данных между системами.

Предлагаю небольшой фиксированный пилот:
- одна интеграция между двумя системами;
- один критический бизнес-поток;
- до 8 согласованных сценариев;
- только авторизованная sandbox/staging-среда;
- отчёт с шагами воспроизведения, доказательствами, рисками и следующими действиями;
- стоимость — €99, условия оплаты и выставления счёта согласуем до старта.

Описание и синтетический пример: https://blvxx.github.io/portfolio/integration-qa-ru.html  
Исходники тестовой лаборатории: https://github.com/blvxx/qa-engineering-labs/tree/main/fintech-qa-platform

Для первого обсуждения достаточно знать провайдера, принимающую систему и один критический сценарий. Доступы, секреты и данные клиентов присылать не нужно.

Если тема больше неактуальна, просто сообщите — дальнейших сообщений не будет.

С уважением,  
Артём Калинин  
blvx8x@gmail.com

## 5. Follow-up policy

- Send only within the permission granted and any applicable law.
- Stop immediately after an objection or opt-out.
- Do not add a contact to a newsletter or automated sequence without separate permission.
- Do not use tracking pixels or scraped personal email addresses.
- Keep the source and consent record with each lead.

## 6. Pipeline template

| Company | Contact | Permission status | Channel | Date | Scope of permission | Next action |
|---|---|---|---|---|---|---|
| [company] | [person/address] | Not requested / Requested / Granted / Withdrawn | [channel] | [date] | [exact scope] | [action] |