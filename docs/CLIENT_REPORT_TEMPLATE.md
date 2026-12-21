# Integration QA Report

> Client-facing template. Complete only with evidence from the agreed test run. Replace every bracketed field. Remove unused sections. Do not include secrets, full card numbers or real customer personal data.

## Document control

| Field | Value |
|---|---|
| Client | [client legal / product name] |
| Engagement ID | [ID] |
| Integration | [upstream] → [receiving system] |
| Environment | [sandbox / staging] |
| Test window | [date, time zone] |
| Report version | [version] |
| Prepared by | [provider] |
| Client approver | [name / role] |

## 1. Executive summary

**Overall result:** [PASS / PASS WITH OBSERVATIONS / ATTENTION REQUIRED / BLOCKED]

**Scope tested:** [one business flow and systems]

**Key outcome:** [plain-language summary]

**Important limitation:** Results apply only to the environment, configuration, data and scenarios listed in this report. This report is not a guarantee of defect absence, a security certification or a regulatory audit.

## 2. Scope and authorisation

- Written client authorisation reference: [reference / date]
- Approved endpoints and actions: [list]
- Explicitly excluded actions: [list]
- Test data type: [synthetic / sanitised]
- Access model: [least-privilege method; never paste credentials]

## 3. Scenario results

| ID | Scenario | Expected result | Observed result | Status | Evidence reference |
|---|---|---|---|---|---|
| QA-01 | Happy path | [expected] | [observed] | [PASS/FAIL/BLOCKED] | [EV-001] |
| QA-02 | Duplicate event | [expected] | [observed] | [PASS/FAIL/BLOCKED] | [EV-002] |
| QA-03 | Transient failure and retry | [expected] | [observed] | [PASS/FAIL/BLOCKED] | [EV-003] |
| QA-04 | Delayed / reordered event | [expected] | [observed] | [PASS/FAIL/BLOCKED] | [EV-004] |
| QA-05 | Invalid / unexpected payload | [expected] | [observed] | [PASS/FAIL/BLOCKED] | [EV-005] |
| QA-06 | Status mapping mismatch | [expected] | [observed] | [PASS/FAIL/BLOCKED] | [EV-006] |
| QA-07 | Amount / currency reconciliation | [expected] | [observed] | [PASS/FAIL/BLOCKED] | [EV-007] |
| QA-08 | Recovery / repeat verification | [expected] | [observed] | [PASS/FAIL/BLOCKED] | [EV-008] |

## 4. Findings

### [FINDING-ID] — [short title]

- **Severity:** [Critical / High / Medium / Low / Observation]
- **Status:** [Open / Retest passed / Accepted risk / Not reproducible]
- **Affected flow:** [flow]
- **Business impact:** [impact in plain language]
- **Preconditions:** [safe test prerequisites]
- **Steps to reproduce:** [numbered, precise steps]
- **Expected:** [expected result]
- **Actual:** [observed result]
- **Evidence:** [redacted evidence reference]
- **Recommendation:** [next action]
- **Retest criteria:** [what must be true]

Repeat this block for each finding.

## 5. Evidence index

| Ref | Timestamp (UTC or stated zone) | Evidence type | Description | Redaction status |
|---|---|---|---|---|
| EV-001 | [time] | [log / request / response / screenshot / report] | [description] | [checked] |

Evidence must be redacted. Never include API keys, access tokens, session cookies, full card numbers, production identifiers that expose customers, or unnecessary personal data.

## 6. Optional provider-to-ledger export reconciliation\n\nComplete this section only if CSV reconciliation was explicitly included in the agreed scope.\n\n| Currency | Provider rows | Provider total | Ledger rows | Ledger total | Difference (provider − ledger) |\n|---|---:|---:|---:|---:|---:|\n| [RUB] | [count] | [amount] | [count] | [amount] | [amount] |\n\n- Matching key after pseudonymisation: [PAY-xxxx mapping / agreed stable key]\n- One-row-per-payment assumption confirmed by client: [yes / no]\n- Fees, refunds, partial captures and split journal lines: [rule / excluded]\n- Findings refer to source row numbers and report aliases; raw payment IDs are not included.\n- Different currencies are totalled separately.\n\n## 7. Residual risks and limitations

- [Untested scenario / unavailable dependency]
- [Environment-specific limitation]
- [Provider behaviour not observable in this test]
- [Assumption that requires client confirmation]

## 8. Recommended next actions

| Priority | Action | Suggested owner | Rationale |
|---|---|---|---|
| [P1/P2/P3] | [action] | [client/provider] | [reason] |

## 9. Conclusion

[Summarise the tested scope and result without overstating assurance.]

## 10. Handover

- Report delivered: [date / approved channel]
- Handover completed: [date]
- Client questions / decisions: [notes]
- Agreed follow-up, if any: [separate scope or no follow-up]

**Prepared by:** [name]  
**Reviewed with client:** [name / date]