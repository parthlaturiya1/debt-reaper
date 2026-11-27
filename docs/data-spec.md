# Data spec: AppState, CSV, storage

## AppState (localStorage key `debt-reaper:v1`, JSON)

```ts
interface AppState {
  version: 1;
  today: string;                 // 'YYYY-MM-DD'. Starts as DEMO_TODAY. The Debt Fog date input may change it. Never the real clock.
  subscriptions: Subscription[];
  debts: Debt[];
  cancellations: Cancellation[]; // a cancelled sub stays here and is drawn as an inscribed tombstone
  reminders: string[];           // sub ids set to "Keep, but remind me"
}
interface Cancellation { subscriptionId: string; cancelledAt: string; saved: Money } // saved = annualCost at cancel time
```

- A cancelled subscription is removed from `subscriptions` and kept as a record in `cancellations` together with a copy of its fields (`subscription: Subscription`) so the tombstone can render. Inscription: `Cancelled {cancelledAt} -- {formatMoney(saved)}/yr escaped`.
- The state is plain JSON. `JSON.parse(JSON.stringify(state))` must give the same engine outputs (property test).
- Nothing is sent off the device.

## CSV import

One file, one header row, UTF-8, `,` separator, RFC 4180 minimal quoting:
- A field containing `,`, `"` or a line break is wrapped in `"`.
- A `"` inside a quoted field is written `""`.
- Line breaks inside quotes are allowed. Line end is `\n` or `\r\n`.
- Blank lines are skipped. Unknown columns are ignored. A bad row is reported with its line number and skipped.

Column `kind` selects the row type. Both types share one header:

| Column | Subscription row | Debt row |
|---|---|---|
| `kind` | `subscription` | `debt` |
| `id` | unique text | unique text |
| `name` | display name | creditor label |
| `amount_minor` | integer minor units | integer minor units |
| `currency` | ISO code, e.g. `USD`, `INR` | ISO code |
| `cycle` | `weekly` `monthly` `quarterly` `yearly` | empty |
| `next_renewal` | `YYYY-MM-DD` | empty |
| `last_used` | `YYYY-MM-DD` or empty (never used) | empty |
| `accrual_date` | empty | `YYYY-MM-DD` |
| `last_payment` | empty | `YYYY-MM-DD` or empty |
| `last_written_ack` | empty | `YYYY-MM-DD` or empty |
| `jurisdiction` | empty | rule id, e.g. `US-CA-CCP337` |

Header: `kind,id,name,amount_minor,currency,cycle,next_renewal,last_used,accrual_date,last_payment,last_written_ack,jurisdiction`

Example:
```
kind,id,name,amount_minor,currency,cycle,next_renewal,last_used,accrual_date,last_payment,last_written_ack,jurisdiction
subscription,sub-netflix,"Netflix, Premium",1550,USD,monthly,2026-12-03,2026-08-29,,,,
debt,debt-card,"Card ""Gold""",500000,USD,,,,2023-03-01,,,US-CA-CCP337
```

Validation (at the CSV boundary): amounts are non-negative integers, dates must be real calendar days, `cycle` is one of four values, `currency` is 3 uppercase letters. An unknown `jurisdiction` is accepted and gives verdict UNKNOWN. `demo-data.csv` (9 subscriptions, 5 debts, all verdict states) is a round-2 task.
