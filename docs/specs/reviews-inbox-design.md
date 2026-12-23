a professional “Reviews Inbox” design for DashDine OS → DineConnect → CRM & Loyalty → Reviews Inbox, built for F&B operations (fast triage, service recovery, outlet-level ownership), with Rose #F43F5E as the accent. Base UI: white, black text, gray borders.

This inbox can unify:

	•	Pulse survey responses (internal reviews)
	•	Online ordering reviews
	•	Delivery feedback (OrderBridge)
	•	(Optional later) Google Reviews integrations

⸻

1) What Reviews Inbox must do
	•	Centralize feedback into a single queue
	•	Classify quickly: positive / neutral / negative
	•	Create tickets for low ratings with SLA
	•	Assign to outlet/manager, track resolution
	•	Link to related context:
	•	order/invoice/table, staff, kitchen timings (optional)
	•	Measure:
	•	response time, resolution time, repeat complaints

⸻

2) Reviews Inbox Home (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Reviews Inbox
	•	Center: Search (customer / order / table / keywords)
	•	Right: Create Ticket (Rose CTA), Export, Saved Views

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	•	New today
	•	Unread
	•	Low ratings (≤2 / NPS detractors)
	•	Open tickets
	•	SLA breaches
	•	Avg response time

Row 2 — Filters Bar (112px) col-span-12
	•	Outlet (All/outlet)
	•	Channel: Dine-in QR / Receipt / Online / Delivery / Aggregator / Google (optional)
	•	Rating: 1–5 or NPS bands (Detractor/Passive/Promoter)
	•	Status: New / In progress / Resolved / Archived
	•	Ticket: Has ticket / No ticket
	•	Assignment: Unassigned / Assigned to me / Assigned team
	•	Tags: Food / Service / Delivery / Pricing / Cleanliness
	•	Date range

⸻

3) Main Inbox Layout (Split View)

Row 3 — Split Canvas col-span-12

A) Inbox List (left) col-span-5 (min 720px)

Card list with each review row:
	•	Rating (stars) + color badge
	•	Short comment snippet
	•	Outlet + channel icon
	•	Time (e.g., “2h ago”)
	•	Ticket badge:
	•	None / Open / Resolved
	•	Priority chip (auto):
	•	High if rating ≤2 or keywords “refund / sick / rude”

Quick actions on row hover:
	•	Assign to me
	•	Create ticket
	•	Mark resolved
	•	Add tag

B) Review Detail Panel (right) col-span-7 (min 720px)

Header:
	•	Rating + customer (masked if anonymous)
	•	Outlet + table/order reference
	•	Status dropdown (New/In progress/Resolved)
	•	Assign owner dropdown
	•	Buttons:
	•	Create Ticket (Rose CTA)
	•	Send apology offer (permission)
	•	Reply (if external channel enabled later)

Tabs inside detail:
	1.	Review
	•	full text, selected reasons, photos
	2.	Context
	•	Order summary (items, total, discount used)
	•	Staff (waiter/cashier) if available
	•	Kitchen timing snapshot (optional)
	3.	Actions
	•	Internal notes timeline
	•	Follow-up tasks (call back, send voucher)
	4.	Ticket
	•	linked ticket details + SLA + status
	5.	Audit
	•	who changed status/assigned, when

⸻

4) Ticket Creation (fast workflow)

When user clicks Create Ticket:
Open a modal/drawer (520px):

Fields:
	•	Ticket type: Food / Service / Delivery / Payment / Hygiene
	•	Severity: Low/Med/High
	•	Assign to: Outlet manager / customer care
	•	SLA target: 1h / 4h / 24h
	•	Action plan: call customer / issue voucher / refund review
	•	Notes
	•	Optional: compensation (needs approval)
	•	Points / Wallet credit / Coupon

Submit → ticket created + linked to review.

⸻

5) Smart tagging & rules (makes it “pro”)

Auto-tags based on:
	•	rating band
	•	reason selection (from surveys)
	•	keyword detection (slow, rude, cold, missing)
	•	channel (delivery vs dine-in)

Auto-routing:
	•	Delivery complaints → delivery manager/team
	•	Food quality → kitchen manager
	•	Service → FOH manager
	•	Hygiene → GM

SLA:
	•	start timer on “New”
	•	breach triggers alert to CommandHub (optional)

⸻

6) “Saved Views” to ship by default
	•	Urgent: 1–2 stars today
	•	Unassigned reviews
	•	Delivery complaints
	•	Open tickets > 24h
	•	VIP customers negative reviews
	•	Promoters (for review-sharing)

⸻

7) Reports inside Reviews Inbox
	•	Response time by outlet/manager
	•	Top complaint themes by outlet
	•	Repeat complaints (same customer / same item)
	•	Ticket resolution rate
