a professional “Surveys” design for DashDine OS → DineConnect → CRM & Loyalty → Surveys (pulling feedback from Pulse, but manageable inside DineConnect), with Rose #F43F5E as the accent. Base UI: white, black text, gray borders.

⸻

1) What “Surveys” should cover in DineConnect
	•	Create/manage survey templates (NPS/CSAT/Star rating)
	•	Configure distribution rules (post-bill, post-delivery, online order complete)
	•	Link survey outcomes to:
	•	Tickets (service recovery)
	•	Segments (promoters/detractors)
	•	Offers (compensation / win-back)
	•	Track analytics: response rate, NPS/CSAT, trends by outlet/channel/staff

Pulse can be the “execution + inbox,” while DineConnect “Surveys” is the CRM side (templates + targeting + customer outcomes).

⸻

2) Surveys Home (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Surveys
	•	Center: Search (survey name)
	•	Right: New Survey (Rose CTA), QR Manager, Export, Settings

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	•	Active surveys
	•	Responses (MTD)
	•	Response rate %
	•	Avg rating / CSAT
	•	NPS score
	•	Open tickets from surveys

Row 2 — Filters (112px) col-span-12
	•	Status: Draft / Active / Scheduled / Paused
	•	Channel: Dine-in QR / Receipt QR / SMS / WhatsApp / Online / Delivery
	•	Outlet scope
	•	Survey type: NPS / CSAT / Stars / Custom
	•	Language: EN/AR
	•	“Creates ticket” toggle (Yes/No)

Row 3 — Surveys Table col-span-12 (720–860px)

Columns:
	•	Survey name
	•	Type (badge)
	•	Channel(s)
	•	Trigger (post-bill/post-delivery)
	•	Outlets
	•	Status
	•	Response rate
	•	Last 7d NPS/CSAT
	•	Actions: Edit / Duplicate / Pause / View results

Right drawer (row click):
	•	Summary + trigger rules + recent performance + ticket rules

⸻

3) Create/Edit Survey (Builder) — exact screen pattern

Row 0 — Sticky Header (72px) col-span-12
	•	Left: Back + Survey Builder
	•	Center: Status chip (Draft/Active/Scheduled)
	•	Right: Save Draft, Publish (Rose CTA), Test Link, Version History

Row 1 — Survey Meta Strip (112px) col-span-12

Inside 12-col:
	•	col-span-4 Survey name
	•	col-span-2 Survey type: NPS / CSAT / Stars / Custom
	•	col-span-2 Language: EN / AR / Dual
	•	col-span-2 Effective from
	•	col-span-2 Effective to / no end

⸻

4) Builder workspace (3-panel layout)

Row 2

A) Left Panel — Distribution & Targeting (col-span-4)

Cards:
	1.	Outlets

	•	All / selected outlets

	2.	Channels

	•	Dine-in QR
	•	Receipt QR
	•	WhatsApp / SMS link
	•	Online checkout completion
	•	Delivery completion (OrderBridge)

	3.	Trigger rules

	•	Trigger moment:
	•	Bill closed
	•	Payment completed
	•	Delivery delivered
	•	Online order completed
	•	Frequency cap:
	•	max 1 survey per customer per X days
	•	Audience targeting:
	•	All customers / members only
	•	Tiers / segments
	•	New customers only (optional)

B) Middle Panel — Questions (col-span-5)

Question blocks (drag/drop reorder):
	•	Rating (NPS 0–10 / Stars 1–5 / CSAT)
	•	Multi-select reasons
	•	Free text comment
	•	Item feedback (optional)
	•	Staff/service rating (optional)
	•	Photo upload (optional)

Conditional logic
	•	If rating ≤ threshold:
	•	show “what went wrong?” reasons + comment
	•	If rating high:
	•	ask “what did you love?” + share prompt (optional)

C) Right Panel — Actions & Preview (col-span-3)

Cards:
	1.	Ticket rules (Service Recovery)

	•	Auto-create ticket if:
	•	NPS ≤ 6 or stars ≤ 2
	•	Assign to:
	•	outlet manager / duty manager
	•	SLA:
	•	respond within X hours

	2.	Incentive (optional)

	•	Offer small reward for completing survey:
	•	points / wallet credit / coupon
	•	Fraud control:
	•	one incentive per customer per X days

	3.	Preview

	•	Phone preview (QR link view)
	•	Shows actual screen flow

	4.	Compliance

	•	Consent for contact (toggle)
	•	Privacy note text

⸻

5) Survey Results (analytics + segmentation)

Survey Detail → “Results” tab (12-col)

Row 1 KPI tiles (6)
	•	Responses
	•	Response rate
	•	NPS/CSAT
	•	Detractors %
	•	Promoters %
	•	Tickets created

Row 2
	•	col-span-8 Trends (daily/weekly)
	•	col-span-4 Outlet ranking

Row 3
	•	col-span-12 Responses table (ledger style)
Columns:
	•	Date | Outlet | Channel | Rating | Tags | Comment | Ticket status | Customer | Actions

One-click actions
	•	Create ticket
	•	Send apology offer (approval)
	•	Add customer to segment (Promoter/Detractor)

⸻

6) Professional add-ons (optional but strong)
	•	A/B survey versions (question wording)
	•	Question bank (standardized templates)
	•	Keyword tagging (auto-tag “slow service”, “cold food”)
	•	Share prompt for promoters (Google review link)
	•	Link to InsightX: correlate low scores with KDS delays / discount overrides