a professional “B2B Contacts” design for DashDine OS → DineConnect → CRM & Loyalty → B2B Contacts, with Rose #F43F5E as the accent. This is the people layer under B2B Accounts (procurement, accounts payable, operations managers), optimized for calling, reminders, PO handling, and collections.

⸻

1) What B2B Contacts should handle
	•	Multiple contacts per company (roles + priority)
	•	Communication preferences (WhatsApp/SMS/Email/Call)
	•	PO workflow relevance (PO approver, requester)
	•	Billing relevance (Accounts Payable, Finance head)
	•	Follow-up history + next follow-up date
	•	Consent flags + opt-out controls
	•	Contact-level notes & attachments (IDs, visiting card)

⸻

2) B2B Contacts List (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: B2B Contacts
	•	Center: Search (name / phone / email / company)
	•	Right: New Contact (Rose CTA), Import, Export, Saved Views

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	•	Total contacts
	•	Primary billing contacts
	•	Primary ordering contacts
	•	Contacts with follow-up due today
	•	Unreachable / bounced contacts
	•	Opted-out contacts

Row 2 — Filters (112px) col-span-12
	•	Account (company)
	•	Role: Procurement / Accounts Payable / Operations / Manager / Owner
	•	Primary type: Billing / Ordering / Both
	•	Status: Active/Inactive
	•	Channel preference: WhatsApp/SMS/Email/Call
	•	Follow-up due: Today/This week/Overdue
	•	Consent: Allowed / Opted out

Row 3 — Contacts Table col-span-12 (720–860px)

Columns:
	•	Contact Name
	•	Company (B2B Account)
	•	Role (badge)
	•	Phone / WhatsApp
	•	Email
	•	Primary tags (Billing / Ordering)
	•	Last contact (time + channel)
	•	Next follow-up (date)
	•	Status
	•	Actions: View / Log call / Send message / Set follow-up

Right drawer (row click):
	•	contact summary + quick actions + linked account

⸻

3) Contact Profile (360°) — 12-column layout

Row 0 — Sticky Header (72px) col-span-12
	•	Left: Back + Contact Profile
	•	Center: Name + role badge + company chip
	•	Right: Save, Log Activity (Rose CTA), More (Deactivate)

Row 1 — Header cards (160px)
	•	col-span-6 Identity
	•	Name, title, role
	•	Company + branch/location (optional)
	•	Primary tags: Billing/Ordering/PO Approver
	•	col-span-3 Communication
	•	Preferred channel
	•	Best contact time
	•	Consent status
	•	col-span-3 Follow-up Snapshot
	•	Next follow-up date/time + owner
	•	Overdue streak (if any)

Row 2 — Tabs + Right panel
	•	col-span-9 Tabs card (min 680px)
	•	col-span-3 Sticky action panel

Tabs
	1.	Activity Timeline
	•	calls/messages/emails notes (chat-style)
	•	outcomes: promised payment date, request quote, complaint
	2.	Orders & Invoices (linked)
	•	invoices associated with this contact (if tagged)
	•	PO references
	3.	Collections
	•	payment promises + reminders
	•	disputes and resolutions
	4.	Documents
	•	visiting card image, PO template, signed contract (optional)
	5.	Notes
	6.	Audit

Right panel (sticky)
	•	Quick actions:
	•	Send statement
	•	Send payment reminder
	•	Create quotation / pro-forma
	•	Open company account profile
	•	Templates dropdown (WhatsApp/email):
	•	Payment reminder
	•	Statement share
	•	Quote follow-up
	•	Meeting request

⸻

4) New Contact (Create screen) — exact fields

Core fields
	•	Company (required)
	•	Contact name (required)
	•	Role (Procurement / Accounts / Ops / Owner)
	•	Title/designation
	•	Phone + WhatsApp toggle
	•	Email
	•	Address/Location (optional)
	•	Primary flags:
	•	Primary billing contact
	•	Primary ordering contact
	•	PO approver
	•	Preferred channel + best time window
	•	Consent:
	•	contact allowed about invoices
	•	marketing opt-in (separate)

Collection helpers
	•	“Receives statements?” toggle
	•	“Receives payment reminders?” toggle

⸻

5) Follow-up mini-module (built-in for contacts)

Inside Contact Profile and also as a bulk view:
	•	Next follow-up date/time
	•	Follow-up owner (staff)
	•	Channel
	•	Note + outcome
	•	Reminder scheduling (optional automation)

⸻

6) Professional extras (optional but great)
	•	Duplicate detection (same phone/email across companies)
	•	Contact scoring:
	•	responsiveness rate
	•	average days-to-pay after reminder
	•	“Escalation contact” field (manager/owner)
	•	“Multiple locations” for large corporates