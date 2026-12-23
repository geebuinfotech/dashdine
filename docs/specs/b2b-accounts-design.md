a professional “B2B Accounts” design for DashDine OS → DineConnect → CRM & Loyalty → B2B Accounts, built for catering, corporate meal plans, hotels, offices, and event clients, with Rose #F43F5E accent. Base UI: white, black text, gray borders.

This is essentially a lightweight CRM + AR-ready account view that links to BillPro + LedgerOne.

⸻

1) What B2B Accounts should manage
	•	Company profiles + TRN, billing addresses
	•	Multiple contacts (procurement, accounts, operations)
	•	Contract terms:
	•	credit limit, payment terms, invoice cycle
	•	approved price lists / special discounts
	•	Ordering preferences:
	•	delivery windows, locations, PO requirement
	•	AR visibility:
	•	outstanding invoices, aging, statements
	•	Collections workflow:
	•	follow-ups, call log, next action date
	•	Disputes + service tickets

⸻

2) B2B Accounts List (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: B2B Accounts
	•	Center: Search (company / TRN / contact / phone)
	•	Right: New Account (Rose CTA), Import, Export, Saved Views

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	•	Total accounts
	•	Active contracts
	•	Total AR outstanding
	•	Overdue AR
	•	Accounts on credit hold
	•	Follow-ups due today

Row 2 — Filters (112px) col-span-12
	•	Outlet/Region
	•	Status: Active / Inactive / On hold
	•	Credit hold: Yes/No
	•	Payment terms (Net 7/15/30/60)
	•	Contract expiry (30/60/90 days)
	•	Outstanding > threshold
	•	Industry tag (Office/Hotel/Event/School)

Row 3 — Accounts Table col-span-12 (720–860px)

Columns:
	•	Account name
	•	TRN
	•	Primary contact
	•	Credit limit
	•	Outstanding (Dr)
	•	Overdue
	•	Terms
	•	Status (Active/Hold)
	•	Next follow-up
	•	Actions: View / Statement / Create Invoice / Log follow-up

Right drawer (row click): account snapshot + quick actions

⸻

3) B2B Account Profile (360°) — 12-column layout

Row 0 — Sticky Header (72px) col-span-12
	•	Left: Back + Account Profile
	•	Center: Account name + status chip (Active/Hold)
	•	Right: Save, Create Invoice (Rose CTA), Log Activity, More (Hold/Unhold)

Row 1 — Header cards (160–180px)
	•	col-span-6 Account Summary
	•	Company name, TRN, billing address
	•	Contract status + renewal date
	•	col-span-3 AR Snapshot
	•	Outstanding, Overdue, Aging bucket highlight
	•	col-span-3 Credit Controls
	•	Credit limit, terms, hold toggle + reason

Row 2 — Tabs + Right panel
	•	col-span-9 Tabs card (min 680px)
	•	col-span-3 Sticky action panel

Tabs (recommended)
	1.	Overview
	•	key notes, tags, service areas, PO required toggle
	2.	Contacts
	•	multiple contacts with roles
	•	primary billing contact
	3.	Contract & Terms
	•	payment terms, billing cycle, agreed discounts
	•	price list assignment (link BillPro Price List)
	•	delivery schedule rules (Mon–Fri 12–2pm)
	4.	Orders & Invoices
	•	list of invoices, SO/PF, receipts, credit notes (BillPro)
	5.	Statements & Aging
	•	ledger-style statement + aging table (LedgerOne)
	6.	Collections
	•	follow-ups + call log + next action date (mini CRM)
	7.	Disputes & Tickets
	•	invoice disputes + service complaints + resolutions
	8.	Audit

Right panel (sticky)
	•	Next follow-up date/time + owner
	•	Quick actions:
	•	Generate statement PDF
	•	Allocate receipt to invoices
	•	Send reminder (template)
	•	Create pro-forma / sales order
	•	Alerts:
	•	credit limit exceeded
	•	overdue > X days
	•	contract expiring

⸻

4) Create/Edit B2B Account (Form layout)

Fields:
	•	Company name (required)
	•	TRN
	•	Billing address + delivery addresses (multiple)
	•	Industry tag + size (optional)
	•	Outlet/region scope
	•	Credit terms:
	•	credit limit
	•	payment terms
	•	invoice cycle (weekly/monthly)
	•	PO required (yes/no)
	•	Pricing:
	•	assigned price list (BillPro)
	•	discount agreement (optional)
	•	Default delivery rules:
	•	time windows, drop locations, special instructions
	•	Documents:
	•	contract PDF, trade license, PO template

⸻

5) Collections mini-module (inside B2B profile)

(You already planned this earlier; B2B needs it strongly)
	•	Follow-up scheduler (next date/time, owner, channel)
	•	Call log outcomes (promised date, amount)
	•	Reminder templates (WhatsApp/email)
	•	“Promise to pay” tracking
	•	KPI: approval turnaround, overdue streak

⸻

6) Professional finance links (LedgerOne)

From B2B profile:
	•	Open Customer Aging filtered to this account
	•	Open Customer Statement ledger view
	•	Allocate receipts drawer (apply receipts to invoices)
	•	Credit hold enforcement:
	•	ServePOS/Online checks credit hold (if B2B ordering enabled)

⸻

7) Extras that make it premium
	•	Contract renewal alerts (30/60/90)
	•	B2B SLA tracking (delivery issues, complaints)
	•	Corporate wallet / deposit tracking (optional)
	•	Multi-contact permissions (PO approver vs accounts payable contact)
	•	“Account health score” (overdue + complaint frequency + order volume)