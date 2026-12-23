“Referrals” design for DashDine OS → DineConnect → Loyalty → Referrals, built for F&B growth (invite friends, reward both sides, track fraud, multi-outlet), with Rose #F43F5E as the accent. Base UI: white, black text, gray borders.

⸻

1) What Referrals must support (F&B-ready)

Referral program types
	•	Double-sided: referrer + friend both get rewards (best)
	•	Single-sided: only referrer rewarded
	•	Tiered rewards: reward increases after 3/5/10 referrals
	•	Campaign-based: seasonal referral promos

Rewards
	•	Points
	•	Wallet credit
	•	Gift card credit
	•	Coupon (free item / % off)

Validation rules
	•	Friend must be new customer (by phone/email/device)
	•	Reward triggers on:
	•	signup
	•	first order
	•	first order above minimum spend
	•	Anti-fraud: rate limits, duplicate prevention, manual review flags

⸻

2) Referrals Home (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Referrals
	•	Center: Program selector + Outlet scope
	•	Right: New Program (Rose CTA), Publish Changes, Settings

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	•	Invites sent (MTD)
	•	New signups from referrals (MTD)
	•	First-order conversions (MTD)
	•	Rewards issued (MTD)
	•	Fraud flags / holds
	•	Top referrers (count)

Row 2 — Two cards
	•	col-span-8 Referral Funnel (card, 280–320px)
	•	Invited → Signed up → First order → Rewarded
	•	col-span-4 Quick Actions (card)
	•	Create program
	•	View pending rewards
	•	Fraud review queue

Row 3 — Leaderboard + Activity
	•	col-span-6 Top Referrers (table)
	•	customer | invites | conversions | rewards earned
	•	col-span-6 Recent Referral Activity (timeline list)
	•	referrer → friend → status

⸻

3) Referral Programs List Screen

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Referral Programs
	•	Center: Search (program name)
	•	Right: New Program (Rose CTA), Duplicate, Export

Row 1 — Filters (112px) col-span-12
	•	Status: Draft / Active / Scheduled / Expired
	•	Channel: POS / Online / Delivery
	•	Reward type: Points / Wallet / Coupon / Gift card
	•	Outlet scope

Row 2 — Programs table col-span-12

Columns:
	•	Program name
	•	Reward model (double/single)
	•	Trigger (signup/first order/min spend)
	•	Friend reward + Referrer reward (summary)
	•	Validity dates
	•	Status
	•	Actions: Edit / Activate / Pause / Archive

⸻

4) Create/Edit Referral Program (Rule Builder)

Row 0 — Sticky Header (72px) col-span-12
	•	Left: Back + Referral Program
	•	Center: Status chip (Draft/Active)
	•	Right: Save Draft, Publish (Rose CTA), Test, Version History

Row 1 — Meta Strip (112px) col-span-12
	•	col-span-4 Program name
	•	col-span-2 Model: Double-sided / Single-sided
	•	col-span-2 Valid from
	•	col-span-2 Valid to / no end
	•	col-span-2 Outlet scope

Row 2 — 3-panel builder layout

A) Left Panel — Eligibility & Channels (col-span-4)
Cards:
	1.	Who can refer

	•	All customers / Members only / Tier-based

	2.	Where it applies

	•	Dine-in POS
	•	Online ordering
	•	Delivery orders (OrderBridge)

	3.	Friend eligibility

	•	New customer definition:
	•	phone unique (required)
	•	email unique (optional)
	•	device fingerprint (optional)
	•	Country code restriction (optional)

B) Middle Panel — Trigger & Rewards (col-span-5)
Card: Trigger
	•	Trigger event:
	•	Signup
	•	First order
	•	First order ≥ AED X
	•	Time limit:
	•	friend must order within X days of signup
	•	Stack rules:
	•	referral coupon stackable? yes/no

Card: Rewards
	•	Friend reward (choose one):
	•	Coupon: “AED 20 off”
	•	Wallet credit: “AED 15”
	•	Points: “150 points”
	•	Referrer reward (choose one):
	•	after friend’s first order
	•	after 3 successful referrals (tiered)
	•	Caps:
	•	max rewards per referrer/day/month
	•	max referral rewards per friend (usually 1)

C) Right Panel — Anti-fraud, Preview, Messaging (col-span-3)
Card: Anti-fraud
	•	limit invites per day
	•	block self-referrals (same phone/email/device)
	•	require min order value for reward
	•	“manual review if suspicious” toggle

Card: Preview
	•	input: sample order amount + channel
	•	output: who gets what reward

Card: Message templates
	•	Share text template (WhatsApp/SMS):
	•	includes referral link + reward summary
	•	Reminder message for friend (optional)

⸻

5) Referral Tracking Screens (operations)

A) Referrals Ledger (Activity)

Table columns:
	•	Date
	•	Referrer
	•	Friend (masked until verified)
	•	Channel
	•	Status:
	•	Invited
	•	Clicked
	•	Signed up
	•	First order placed
	•	Reward issued
	•	Blocked/Rejected
	•	Reward details
	•	Actions: View, Approve reward (if manual), Flag

B) Fraud / Holds Queue
	•	cards with reasons:
	•	same device
	•	repeated small orders
	•	unusual rate
	•	actions:
	•	approve, reject, blacklist

⸻

6) Customer-side referral experience (in DineConnect / Online)

In customer profile / online account:
	•	“Invite & Earn” page
	•	Shows:
	•	referral code + share link
	•	copy button + WhatsApp share
	•	progress: invited → joined → ordered → reward earned
	•	earned rewards history

⸻

7) Data fields (minimum you should store)
	•	program_id, rules_json, validity dates, outlet scope
	•	referral_code per customer
	•	referral_event:
	•	referrer_customer_id
	•	friend_customer_id (nullable until signup)
	•	channel
	•	status timestamps
	•	reward_issued flags + reward ids (coupon/wallet/points)
