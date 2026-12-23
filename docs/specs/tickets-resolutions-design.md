a professional “Tickets & Resolutions” design for DashDine OS → DineConnect → CRM & Loyalty → Tickets & Resolutions, built for F&B service recovery (fast triage, SLA, compensation, audit), with Rose #F43F5E as the accent. Base UI: white, black text, gray borders.

⸻

1) What Tickets & Resolutions should cover
	•	Convert issues into trackable tickets from:
	•	Pulse surveys (low ratings)
	•	Reviews Inbox
	•	Delivery complaints (OrderBridge)
	•	Online ordering support
	•	Manual tickets (walk-in/customer call)
	•	Assign owners, enforce SLAs, and record outcomes
	•	Provide compensation tools (voucher/points/wallet) with approvals
	•	Track resolution quality + repeat issues

⸻

2) Tickets & Resolutions Home (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Tickets & Resolutions
	•	Center: Search (ticket id / customer / order / phone)
	•	Right: New Ticket (Rose CTA), Bulk actions, Export, Saved Views

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	•	Open tickets
	•	New today
	•	SLA at risk (due soon)
	•	SLA breached
	•	Avg response time
	•	Avg resolution time

Row 2 — Filters Bar (112px) col-span-12
	•	Outlet (All/outlet)
	•	Channel source: Pulse / Review / Delivery / Online / Manual
	•	Type: Food / Service / Delivery / Billing / Hygiene / Other
	•	Severity: Low/Med/High
	•	Status: New / Assigned / In Progress / Waiting Customer / Resolved / Closed
	•	Owner: Unassigned / Me / Team
	•	SLA: On track / At risk / Breached
	•	Date range
	•	“Has compensation” toggle
	•	“Repeat issue” toggle

⸻

3) Main Tickets Layout (Split + Kanban toggle)

Row 3 — View switch col-span-12 (44px)
	•	Toggle: Table View | Kanban View
	•	Quick actions: Assign to me, Change status, Add tags

⸻

A) Table View (default)

Row 4 — Tickets Table col-span-12 (720–860px)

Columns:
	•	Ticket ID
	•	Created time
	•	Outlet
	•	Source (badge)
	•	Customer (masked if needed)
	•	Issue type + tags
	•	Severity (chip)
	•	Status
	•	Owner
	•	SLA due / SLA state
	•	Last action
	•	Actions: View / Assign / Resolve

Row click opens Ticket Detail Drawer (520px)

⸻

B) Kanban View (ops-friendly)

Columns:
	•	New
	•	Assigned
	•	In Progress
	•	Waiting Customer
	•	Resolved
Cards show:
	•	severity, SLA timer, outlet, short summary
Drag/drop changes status (permission + audit).

⸻

4) Ticket Detail (Drawer / Full page)

Header
	•	Ticket ID + severity + SLA countdown
	•	Status dropdown
	•	Owner dropdown
	•	Buttons:
	•	Resolve (Rose CTA)
	•	Add compensation (permission)
	•	Escalate
	•	Link to order/invoice

Tabs
	1.	Summary
	•	Issue category, outlet, channel
	•	Customer info + consent status
	•	Linked entities: Order/Invoice/Table/Delivery partner
	2.	Timeline
	•	Internal notes + actions log (chat-style)
	•	Attachments (photos/screenshots)
	3.	Customer Contact
	•	Call/WhatsApp/email logs (manual entry)
	•	“Contacted?” checkbox + outcome
	4.	Compensation
	•	Wallet credit / points / coupon
	•	Approval status + issued reference
	5.	Root Cause
	•	Reason tags (slow service, cold food, missing item)
	•	Staff/station involved (optional mapping)
	6.	Audit
	•	status changes, owner changes, approvals, timestamps

⸻

5) Resolution Workflow (fast + structured)

Resolution modal (when clicking Resolve)

Fields:
	•	Resolution type:
	•	Apology only
	•	Replaced item
	•	Refund processed
	•	Voucher issued
	•	Wallet credit issued
	•	Root cause (required dropdown):
	•	Food quality, Service delay, Wrong order, Delivery delay, Billing issue, Hygiene
	•	Notes (required)
	•	Follow-up required toggle:
	•	due date/time + assignee
	•	Close as:
	•	Resolved (awaiting confirmation)
	•	Closed (final)

SLA stops at Resolved/Closed depending on policy.

⸻

6) Compensation tools (professional)

Inside ticket:
	•	Add compensation:
	•	Coupon (Offer Builder)
	•	Wallet credit
	•	Bonus points
Rules:
	•	Requires approval if amount > threshold or severity is high
	•	Auto-expiry for compensation
	•	Prevent double-compensation for same order (warning)

⸻

7) SLA & Escalation (must-have)
	•	SLA templates by severity:
	•	High: respond 30 mins, resolve 4 hours
	•	Medium: respond 2 hours, resolve 24 hours
	•	Low: respond 24 hours, resolve 3 days
Escalation:
	•	At-risk → notify outlet manager
	•	Breached → notify regional manager / CommandHub

⸻

8) “Repeat Issues” intelligence (premium)
	•	Detect repeats:
	•	same outlet + same issue type within 7 days
	•	same menu item complaint spike
	•	Show “Repeat” badge + link to similar tickets
	•	Suggest action:
	•	training note for staff (StaffSuite)
	•	recipe fix (PrepLab)
	•	inventory substitution issue (StockIQ)

⸻

9) Saved Views (ship by default)
	•	SLA Breached (All outlets)
	•	High severity today
	•	Unassigned tickets
	•	Delivery complaints (OrderBridge)
	•	Food quality complaints (Kitchen)
	•	Tickets with compensation pending approval