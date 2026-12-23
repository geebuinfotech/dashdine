a professional “Campaigns” design for DashDine OS → DineConnect → Offers & Campaigns → Campaigns, built for F&B marketing + retention, with Rose #F43F5E as the accent. Base UI: white, black text, gray borders.

⸻

1) What “Campaigns” should handle
	•	Run targeted messaging via WhatsApp / SMS / Email (pluggable)
	•	Choose audience from segments (RFM, tiers, behavior)
	•	Attach an Offer (coupon/auto-apply) or Wallet credit / Points
	•	Track performance: sent → delivered → clicked → redeemed → revenue
	•	Support automation journeys: birthday, win-back, post-visit feedback (Pulse)

⸻

2) Campaigns Home (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Campaigns
	•	Center: Search (campaign name)
	•	Right: New Campaign (Rose CTA), Automation, Templates, Export

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	•	Active campaigns
	•	Scheduled
	•	Sent (MTD)
	•	Delivery rate %
	•	Redemption rate %
	•	Revenue attributed (MTD)

Row 2 — Filters (112px) col-span-12
	•	Status: Draft / Scheduled / Running / Completed / Paused
	•	Channel: WhatsApp / SMS / Email
	•	Audience: Segment / Tier / All customers
	•	Offer attached: Yes/No
	•	Outlet scope
	•	Date range

Row 3 — Campaign Table col-span-12 (720–860px)

Columns:
	•	Campaign name
	•	Channel(s)
	•	Audience size
	•	Scheduled time
	•	Status
	•	Delivery %
	•	CTR %
	•	Redemptions
	•	Revenue attributed
	•	Actions: View / Duplicate / Pause / Stop

Right drawer (row click):
	•	Summary + message preview + key metrics + timeline

⸻

3) New Campaign Wizard (exact screen pattern)

Row 0 — Sticky Header (72px) col-span-12
	•	Left: Back + New Campaign
	•	Center: Stepper (1–5)
	•	Right: Save Draft, Schedule/Send (Rose CTA)

Steps
	1.	Campaign details
	2.	Audience
	3.	Message & offer
	4.	Schedule & compliance
	5.	Review & launch

⸻

Step 1: Campaign Details (12-col)
	•	col-span-6 Campaign name + objective (Win-back / Upsell / Awareness)
	•	col-span-3 Outlet scope (All/selected)
	•	col-span-3 Channel selection (WhatsApp/SMS/Email)
	•	col-span-12 Tags + notes

⸻

Step 2: Audience (12-col)

Row: Split view
	•	col-span-8 Segment Builder card
	•	Choose:
	•	Saved segment (RFM/behavior)
	•	Tier filter
	•	New customers
	•	Lapsed customers (30/60/90)
	•	Delivery-only customers
	•	High spenders
	•	Exclusions:
	•	opted-out customers
	•	recently contacted (cooldown X days)
	•	col-span-4 Audience Preview card (sticky)
	•	Estimated recipients count
	•	Top outlets, top tiers
	•	Consent coverage % (WhatsApp/SMS)
	•	“Sample recipients” list (5)

⸻

Step 3: Message & Offer (12-col)

Row 1
	•	col-span-8 Message Composer card
	•	Template picker
	•	Personalization tokens:
	•	{{first_name}}, {{points_balance}}, {{last_visit}}, {{favorite_item}}
	•	Message preview (phone mock)
	•	Short link builder (trackable)
	•	col-span-4 Offer Attachment card
	•	Attach Offer (from Offer Builder)
	•	OR grant:
	•	Wallet credit
	•	Bonus points
	•	Gift card discount code (optional)
	•	Redemption window (7/14/30 days)

Add “A/B test” toggle (optional)
	•	Two message versions
	•	Split audience 50/50
	•	Compare CTR and redemption

⸻

Step 4: Schedule & Compliance (12-col)
	•	col-span-6 Schedule card
	•	Send now / schedule date-time
	•	Timezone handling per outlet
	•	Quiet hours enforcement (e.g., 9am–9pm)
	•	col-span-6 Compliance card
	•	Consent required (toggle by channel)
	•	Opt-out text auto-appended
	•	Cooldown rule (don’t message same customer too often)

⸻

Step 5: Review & Launch (12-col)
	•	col-span-8 Summary card
	•	audience size, channel cost estimate (optional), message preview, offer details
	•	col-span-4 Risk checks card
	•	missing consent count
	•	offer conflicts
	•	budget cap (optional)
	•	CTA: Schedule / Send Now (Rose)

⸻

4) Campaign Analytics (inside Campaign detail)

Tabs:
	1.	Overview (funnel)
	2.	Delivery (sent/delivered/failed reasons)
	3.	Clicks (link clicks)
	4.	Redemptions (orders + invoices)
	5.	Revenue & ROI (optional)
	6.	Audience (who received)
	7.	Audit

Key charts:
	•	Funnel: Sent → Delivered → Clicked → Redeemed
	•	Outlet-wise performance
	•	Segment-wise performance
	•	Time-to-redeem distribution

⸻

5) Automation Journeys (separate but linked)

Prebuilt automations:
	•	Birthday reward
	•	Welcome series (new customer)
	•	Win-back (no visit 30/60 days)
	•	Post-visit feedback request (Pulse)
	•	“Points expiring” reminder

UI pattern:
	•	Flow builder (nodes): trigger → wait → send → condition → reward

⸻

6) Professional features to add
	•	Campaign cooldown policy (global)
	•	Frequency cap per customer/week
	•	Suppression list (do-not-contact)
	•	Cost tracking (SMS credits, WhatsApp template fees)
	•	Approval workflow for large blasts
	•	Template library with brand-approved messages
