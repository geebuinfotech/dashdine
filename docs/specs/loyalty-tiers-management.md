1) What the Tiers screen must manage

A Tier defines:
	•	Eligibility: how customers qualify (spend/visits/points)
	•	Benefits: earn multipliers, redemption boosts, perks (free items, priority)
	•	Rules: upgrade/downgrade windows, grace period, exclusions
	•	Scope: outlets/channels (dine-in/delivery/online)
	•	Governance: effective dates, versioning, approvals

⸻

2) Tiers Overview Screen (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Loyalty Tiers
	•	Center: Program selector (if multiple brands) + Outlet scope (All/outlet)
	•	Right: New Tier (Rose CTA), Publish Changes, Settings

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	•	Active tiers
	•	Members enrolled (total)
	•	Tier upgrades (MTD)
	•	Tier downgrades (MTD)
	•	Revenue from members (MTD)
	•	Points issued (MTD)

Row 2 — Tier Cards (visual + actionable) col-span-12

Display tiers as horizontal cards (or columns):
Each Tier card (recommended width ~ col-span-3 for 4 tiers):
	•	Tier name + icon (Bronze/Silver/Gold/Platinum)
	•	Qualification summary (e.g., “AED 3,000 in 90 days”)
	•	Members count
	•	Key perks chips (2x points, birthday reward, 5% off)
	•	Actions: Edit | Duplicate | Disable

For 3 tiers, use col-span-4 each.

Row 3 — Rules & Transitions Panel
	•	col-span-8 Tier Transitions (card, 320–380px)
	•	Upgrade logic: immediate / monthly evaluation
	•	Downgrade logic: grace period days
	•	Evaluation window: rolling 30/60/90/365
	•	“Keep tier for X days after upgrade” toggle
	•	col-span-4 Preview / Simulator (card, 320–380px)
	•	Input: spend, visits, points, period
	•	Output: tier achieved + next tier progress bar

⸻

3) Create/Edit Tier Screen (Rule Builder)

Row 0 — Sticky Header (72px) col-span-12
	•	Left: Back + Tier
	•	Center: Status chip (Draft/Active/Scheduled)
	•	Right: Save Draft, Publish (Rose CTA), Test, Version History

Row 1 — Tier Meta Strip (112px) col-span-12
	•	col-span-4 Tier name (e.g., Gold)
	•	col-span-2 Tier rank (1–N)
	•	col-span-2 Effective from
	•	col-span-2 Effective to / no end
	•	col-span-2 Badge color/icon selector (visual only)

Row 2 — 3-panel builder layout

A) Left Panel — Eligibility (col-span-4)
Card: Qualification
	•	Choose qualification method (radio):
	1.	Spend-based (AED)
	2.	Visit-based
	3.	Points-earned based
	4.	Mixed (AND/OR)
Fields (depending on selection):
	•	Spend threshold: AED X
	•	Visits threshold: N visits
	•	Window: rolling 30/60/90/365 days
	•	Channel scope: dine-in / delivery / online
	•	Outlet scope: all / selected

Card: Entry policy
	•	Auto-enroll customers on first visit toggle
	•	Manual assign allowed (admin) toggle

B) Middle Panel — Benefits (col-span-5)
Card: Points benefits
	•	Earn multiplier: 1x / 1.25x / 1.5x / 2x
	•	Bonus points per bill (optional)
	•	Points expiry extension (optional)

Card: Discount/Perks
	•	% off (cap per bill)
	•	Free item reward (choose item + frequency)
	•	Birthday reward voucher (toggle + template)
	•	Priority support / VIP tag (internal)

Card: Redemption boosts
	•	Better redemption rate (e.g., 100 pts = AED 11 instead of 10)
	•	Redemption cap increase (optional)

C) Right Panel — Controls & Preview (col-span-3)
Card: Guards
	•	Exclusions: discounted bills, gift cards, staff meals
	•	Max benefits per day/month
	•	Fraud prevention toggle (block if abnormal refunds)

Card: Tier transitions
	•	Downgrade grace period days
	•	Requalification rule (keep tier if within 80% threshold)
	•	Manual override (admin) toggle

Card: Preview
	•	Live calculator:
	•	enter sample customer spend/visits
	•	shows earned multiplier + estimated monthly points

⸻

4) “Tier Progress” UI on Customer Profile (recommended)

In Customer Profile → Loyalty panel:
	•	Progress bar to next tier
	•	“You need AED X more in 30 days to reach Gold”
	•	Current benefits list (chips)

⸻

5) Professional add-ons (optional but strong)
	•	Tier revenue attribution: how much each tier contributes
	•	Tier churn risk: users about to downgrade
	•	Outlet-specific tiers (franchise model) with HQ governance
	•	Tier-based offers (Gold-only promos)