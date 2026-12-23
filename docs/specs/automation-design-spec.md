a professional “Automation” design for DashDine OS → DineConnect → Offers & Campaigns → Automation, built for F&B retention workflows (birthday, win-back, post-visit feedback, points expiry), with Rose #F43F5E as the accent. Base UI: white, black text, gray borders.

⸻

1) What Automation should do (F&B-native)
	•	Run always-on journeys triggered by customer behavior:
	•	visit/order
	•	inactivity (30/60/90 days)
	•	birthday/anniversary
	•	low rating (Pulse)
	•	points expiring
	•	Deliver actions via channels:
	•	WhatsApp / SMS / Email / in-app
	•	Apply rewards:
	•	Offer coupon
	•	Bonus points
	•	Wallet credit
	•	Gift card promo
	•	Track results:
	•	sent → delivered → clicked → redeemed → revenue

⸻

2) Automation Home (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Automation
	•	Center: Search (journey name)
	•	Right: New Automation (Rose CTA), Templates, Settings

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	•	Active automations
	•	Running customers (in journeys)
	•	Messages sent (MTD)
	•	Redemptions (MTD)
	•	Failures (delivery/errors)
	•	Revenue attributed (MTD)

Row 2 — Templates Gallery col-span-12 (280–340px)

Cards (click to create):
	•	Welcome Journey
	•	Birthday Reward
	•	Win-back 30/60/90
	•	Post-visit Feedback (Pulse)
	•	Points Expiry Reminder
	•	Delivery “Sorry” Recovery (late delivery)

Row 3 — Automations Table col-span-12 (720–860px)

Columns:
	•	Automation name
	•	Trigger
	•	Audience size (eligible)
	•	Active now (in journey)
	•	Status (Draft/Active/Paused)
	•	Last run / next run
	•	Actions: Edit / Pause / Duplicate / View analytics

Right drawer: mini funnel + node preview + audit

⸻

3) Automation Builder (Flow Designer) — exact UI

Row 0 — Sticky Header (72px) col-span-12
	•	Left: Back + Automation Builder
	•	Center: Status chip (Draft/Active) + Version
	•	Right: Save Draft, Activate (Rose CTA), Test, Publish changes

Row 1 — Flow Canvas Workspace

Layout (12-col)
	•	Left palette col-span-3 (sticky)
	•	Canvas col-span-6
	•	Properties panel col-span-3 (sticky)

⸻

A) Left Palette (blocks library)

Triggers
	•	First order / first visit
	•	Order completed (POS/Online/Delivery)
	•	No visit in X days (win-back)
	•	Birthday / anniversary
	•	Points expiring in X days
	•	Low rating from Pulse (≤2 stars / NPS ≤6)
	•	High spender milestone (LTV threshold)

Conditions
	•	Tier is Gold/Platinum
	•	Channel = delivery only / dine-in only
	•	Outlet = specific
	•	Order value ≥ AED X
	•	Last visit within X days
	•	Has consent (WhatsApp/SMS)
	•	Exclude if already redeemed similar offer

Actions
	•	Send WhatsApp / SMS / Email
	•	Issue coupon/offer
	•	Add wallet credit
	•	Add bonus points
	•	Create service recovery ticket (Pulse)
	•	Notify manager (CommandHub) (optional)

Timing
	•	Wait X hours/days
	•	Send at best time window (e.g., 5–8pm)
	•	Quiet hours enforcement

⸻

B) Canvas (node flow)
	•	Drag/drop nodes connected by arrows
	•	Each node shows:
	•	icon + title
	•	summary line (“Send WhatsApp template A”)
	•	small status chip (“Consent required” warning)

Flow zoom + mini-map (tablet friendly).

⸻

C) Properties Panel (edit selected node)

Depending on node type:

Trigger node properties
	•	Trigger definition (e.g., “No visit in 30 days”)
	•	Audience scope:
	•	outlets/channels
	•	tiers/segments
	•	Cooldown:
	•	don’t re-enter journey within X days

Condition node properties
	•	rule builder (AND/OR)
	•	test examples button

Action node properties (message + reward)
	•	Channel + template picker
	•	Personalization tokens:
	•	{{first_name}}, {{points}}, {{favorite_item}}, {{last_visit}}
	•	Attach offer / wallet / points
	•	Redemption validity (7/14/30 days)

Wait node properties
	•	duration
	•	best-time send toggle
	•	time window scheduler

⸻

4) “New Automation” wizard (quick-start)

When user clicks New Automation, show a 4-step setup:
	1.	Select template (win-back/birthday/etc.)
	2.	Choose outlets + eligibility
	3.	Configure reward (offer/wallet/points)
	4.	Review → Activate

⸻

5) Built-in Automation Templates (must-have for F&B)
	1.	Welcome Journey

	•	Trigger: first visit/order
	•	Action: thank you + points rules + small offer

	2.	Birthday Reward

	•	Trigger: birthday
	•	Action: voucher + reminder 3 days later if unused

	3.	Win-back 30/60/90

	•	Trigger: no visit
	•	Condition: high spender gets bigger incentive
	•	Action: offer + follow-up

	4.	Post-Visit Feedback (Pulse)

	•	Trigger: bill closed
	•	Action: feedback link (QR not needed)

	5.	Points Expiry Reminder

	•	Trigger: points expiring in 7 days
	•	Action: reminder + suggestion offer

	6.	Service Recovery

	•	Trigger: low rating
	•	Action: apology + ticket creation + optional compensation (approval)

⸻

6) Automation Analytics (per journey)

Tabs inside automation detail:
	•	Funnel: Entered → Sent → Delivered → Clicked → Redeemed
	•	Drop-offs by step
	•	Revenue attributed
	•	Offer redemption rate
	•	SLA for recovery tickets (if used)
	•	A/B test results (optional)

⸻

7) Professional controls & safety
	•	Consent enforcement per channel
	•	Frequency cap per customer/week
	•	Quiet hours
	•	Approval required for:
	•	wallet credits above threshold
	•	high discount offers
	•	Audit log for every change + activation