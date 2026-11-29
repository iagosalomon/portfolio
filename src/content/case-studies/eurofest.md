---
title: Saving Eurofest
summary: Registrations for the shop's annual European car show were stuck at 22 of the 70 needed, three weeks out. The data pointed to one design choice. I rebuilt the flow in a day and registrations reached 42 in five days.
headline: 22 → 42
stats:
  - { value: "22 → 42", label: "registrations in 5 days" }
  - { value: "~6%", label: "form completion before the rebuild" }
  - { value: "1 day", label: "to rebuild" }
facts:
  - { key: "Role", value: "Product owner, designer and builder" }
  - { key: "When", value: "August 2026" }
  - { key: "Built in", value: "1 day" }
  - { key: "Tools", value: "Webflow, Tally, Airtable, Make, Stripe, Mailjet, Meta Ads" }
  - { key: "Team", value: "Solo, with the owner approving entries" }
context:
  - "Eighth annual show. 2025: 81 entries from 76 owners on WordPress. 2026: new stack on eurofest.net."
problem:
  - "On Aug 19, 22 of 70 registrations were in, the show was on Sept 12, and the owner was ready to cancel."
  - "It affected entrants, the owner, and whoever chased payments by hand."
found:
  - "360 visits, 22 submissions, about a 4 second average visit."
  - "The form asked people to pay before being approved for a judged show."
decisions:
  - { decision: "Apply free, pay after approval", tradeoff: "TODO: trade-off" }
  - { decision: "People decide, automation executes", tradeoff: "TODO: trade-off" }
  - { decision: "One control screen in Airtable", tradeoff: "TODO: trade-off" }
  - { decision: "Build on existing tools", tradeoff: "TODO: trade-off" }
  - { decision: "Migrate existing payers first", tradeoff: "TODO: trade-off" }
built:
  - "Free application"
  - "Owner approves"
  - "Stripe invoice emailed"
  - "Paid and confirmed"
  - "Refunds by status change"
results:
  rows:
    - { value: "22", label: "Aug 19" }
    - { value: "29", label: "Aug 20" }
    - { value: "42", label: "Aug 24" }
  note: "Payments, confirmations and refunds run without chasing."
learned:
  - "Look at drop-off before spending on ads."
  - "Disagree, commit, come back with data."
  - "Keep human decisions human."
next:
  - "TODO: final registration count"
  - "TODO: did the show run on Sept 12"
  - "TODO: refunds processed automatically"
gallery:
  - "TODO: Tally analytics screenshot"
  - "TODO: Airtable board screenshot"
  - "TODO: Make scenario screenshot"
  - "TODO: eurofest.net before and after"
nextCase:
  title: "AI agents for a one-person tech team"
  note: "draft pending"
---
