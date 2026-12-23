1) What this screen should manage

A “Points Rule” defines:
	•	Earn rule: how customers earn points (spend/visit/category/item)
	•	Redeem rule: how points convert to value + limits
	•	Eligibility: outlets, channels, customer segments
	•	Guards: exclusions, caps, anti-abuse rules
	•	Validity: effective dates + expiry policy
	•	Approval & audit: maker-checker + versioning

⸻

2) Points Rules List (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Points Rules
	•	Center: Search (rule name / outlet / tag)
	•	Right: New Rule (Rose CTA), Publish Changes, Import/Export (optional)

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	•	Active rules
	•	Draft rules
	•	Scheduled rules
	•	Points issued (MTD)
	•	Points redeemed (MTD)
	•	Expiring points (next 30 days)

Row 2 — Filters (112px) col-span-12
	•	Rule type: Earn / Redeem
	•	Status: Draft / Active / Scheduled / Expired
	•	Outlet scope
	•	Channel: Dine-in / Takeaway / Delivery / Online / Aggregators
	•	Segment: VIP / Tier / Custom segment
	•	Stackable: Yes/No
	•	Effective date range

Row 3 — Rules Table col-span-12 (720–860px)

Columns:
	•	Priority
	•	Rule name
	•	Type (Earn/Redeem)
	•	Scope (Outlets/Channels)
	•	Earn rate / Redeem rate (summary)
	•	Caps (daily/monthly)
	•	Status
	•	Effective dates
	•	Actions: Edit / Duplicate / Activate / Archive

Right drawer (row click):
	•	Full rule summary + eligibility + exclusions + audit history

⸻

3) Create/Edit Points Rule (Rule Builder) — exact screen pattern

Row 0 — Sticky Header (72px) col-span-12
	•	Left: Back + Points Rule
	•	Center: Status chip (Draft/Scheduled/Active)
	•	Right: Save Draft, Publish (Rose CTA), Test Rule, Version History

Row 1 — Rule Meta Strip (112px) col-span-12

Inside 12-col:
	•	col-span-4 Rule name
	•	col-span-2 Rule type: Earn / Redeem
	•	col-span-2 Priority (1 = highest)
	•	col-span-2 Effective From
	•	col-span-2 Effective To / “No end date”

Row 2 — 3-panel layout (the builder)

A) Left Panel — Eligibility (col-span-4)
Cards:
	1.	Outlets

	•	All outlets / selected outlets

	2.	Channels

	•	Dine-in, Takeaway, Delivery, Online, Aggregators

	3.	Customer Eligibility

	•	All customers / only members
	•	Tiers: Silver/Gold/Platinum
	•	Segments selector (saved segments)

	4.	Time rules

	•	Days: weekdays/weekends
	•	Time window: happy hour (optional)

B) Middle Panel — Rule Logic (col-span-5)
This is the “how points work” panel.

If Rule type = Earn
Choose earn basis (radio cards):
	•	Spend-based
	•	Visit-based (stamps)
	•	Item/Category-based
	•	Bonus multiplier (campaign boost)

Then show relevant fields:

Spend-based
	•	Earn: X points per AED Y
	•	Min bill amount
	•	Earn on: Net sales / gross / excluding VAT (toggle)
	•	Include service charge (toggle)

Visit-based
	•	X points per visit
	•	Visit definition: “bill closed” / “order delivered”
	•	Max visits rewarded per day

Category/Item-based
	•	Add eligible categories/items
	•	Rate per category (optional):
	•	“Beverages 2x points”
	•	Exclusions list (items/categories)

Bonus multiplier
	•	2x / 3x multiplier
	•	Time window + outlets + segment

If Rule type = Redeem
	•	Conversion: N points = AED M
	•	Max redemption per bill: fixed AED or %
	•	Minimum points to redeem
	•	Can redeem on discounted bills? (toggle)
	•	Allow partial redemption? (toggle)

C) Right Panel — Caps, Guards, Preview (col-span-3)
Cards:
	1.	Caps

	•	Max points per bill
	•	Max points per day
	•	Max points per month

	2.	Anti-abuse

	•	Block earning on refunds/voids (toggle)
	•	Reversal policy: points reversed on return/credit note (toggle)
	•	Cooldown after account creation (optional)

	3.	Expiry

	•	Points expiry: never / 90 days / 180 days / 365 days
	•	Expiry calculation: from earn date / end of month

	4.	Test & Preview

	•	Small sandbox:
	•	Input bill amount + channel + outlet + tier
	•	Shows earned points / redeemable value
	•	Shows which rule matched (priority)

⸻

4) “Publish Changes” workflow (professional)
	•	Rules are versioned:
	•	Draft → Reviewed/Approved → Active
	•	Maker-checker approvals:
	•	required when redemption value changes or caps increase
	•	Publish options:
	•	Publish now
	•	Schedule (midnight)
	•	Publish to pilot outlets first

Audit stored:
	•	before/after rule JSON
	•	who changed, who approved, timestamps

⸻

5) Extra features to make it truly premium
	•	Rule Conflicts detector: warns if 2 rules apply to same channel/segment/time
	•	Simulation mode: run against last 7 days of sales (estimate points liability)
	•	Loyalty liability preview: expected points issued × redemption rate (finance view)
	•	“Excluded payment methods”: e.g., do not issue points on credit sales (optional)
	•	Staff misuse guard: earning blocked when bill discount override was used (optional rule)