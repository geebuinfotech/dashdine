a professional “Offer Builder” design for DashDine OS → DineConnect → Offers & Campaigns → Offer Builder, optimized for F&B promos (BOGO, combos, happy hour, tier-only, delivery-only), with Rose #F43F5E as the accent. Base UI: white, black text, gray borders.

⸻

1) What Offer Builder must support

Offer types (must-have)
	1.	% Discount (bill-level / category / item)
	2.	Flat Discount (AED off)
	3.	BOGO / Buy X Get Y
	4.	Bundle / Meal Deal (combo pricing)
	5.	Happy Hour / Time-based pricing
	6.	Free Item (on min spend or on specific item)
	7.	Delivery-only promo (OrderBridge/Online)
	8.	Tier/Segment-only (Gold-only, VIP-only)

Controls
	•	Validity dates + time windows + blackout dates
	•	Channels: Dine-in / Takeaway / Delivery / Online / Aggregator
	•	Limits: per customer, per day, total redemptions
	•	Stacking rules: stackable vs non-stackable
	•	Exclusions: items/categories/payment methods
	•	Approval workflow for high-discount offers
	•	Audit + versioning

⸻

2) Offer Builder List (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Offer Builder
	•	Center: Search (offer name / code)
	•	Right: New Offer (Rose CTA), Promo Calendar, Export

Row 1 — KPI tiles (6) each col-span-2
	•	Active offers
	•	Scheduled
	•	Expiring soon
	•	Redemptions (MTD)
	•	Discount given (MTD)
	•	Offer ROI (if tracked)

Row 2 — Filters (112px) col-span-12
	•	Status: Draft / Active / Scheduled / Paused / Expired
	•	Offer type
	•	Channel
	•	Outlet scope
	•	Tier/segment
	•	Stackable yes/no

Row 3 — Offers Table col-span-12 (720–860px)

Columns:
	•	Offer name
	•	Type
	•	Code / Auto-apply
	•	Validity
	•	Scope (outlets/channels)
	•	Limits
	•	Status
	•	Actions: Edit / Duplicate / Pause / Activate

Right drawer: offer summary + rules + recent redemptions + audit

⸻

3) Create/Edit Offer — Exact Builder Screen (12-column)

Row 0 — Sticky Header (72px) col-span-12
	•	Left: Back + Offer
	•	Center: Status chip (Draft/Scheduled/Active)
	•	Right: Save Draft, Publish (Rose CTA), Test Offer, Version History

Row 1 — Offer Meta Strip (112px) col-span-12

Inside 12-col:
	•	col-span-4 Offer name
	•	col-span-2 Offer type (dropdown)
	•	col-span-2 Offer code (optional) OR “Auto-apply” toggle
	•	col-span-2 Priority (for auto-apply ordering)
	•	col-span-2 Stackable toggle (Yes/No)

⸻

4) Offer Builder (3-panel layout)

Row 2 — Left Panel (Eligibility) col-span-4

Card stack:

A) Outlet & Channel Scope
	•	Outlets: All / selected
	•	Channels:
	•	Dine-in POS
	•	Takeaway
	•	Delivery
	•	Online
	•	Aggregators (optional)

B) Customer Eligibility
	•	All customers / Members only
	•	Tiers (Silver/Gold/Platinum)
	•	Segments selector (RFM segments)
	•	New customer only toggle (optional)

C) Validity & Schedule
	•	Valid from / to
	•	Days of week
	•	Time window (Happy hour)
	•	Blackout dates (holidays)
	•	“Schedule publish at midnight” toggle

⸻

Row 2 — Middle Panel (Offer Rules) col-span-5

This changes based on Offer Type. Use a consistent “Rule Blocks” pattern.

Block 1: Trigger / Condition

Common fields:
	•	Minimum bill amount (AED)
	•	Minimum quantity (optional)
	•	Applies to:
	•	Entire bill
	•	Selected categories
	•	Selected items
	•	Exclude categories/items (multi-select)

Block 2: Benefit (the discount)

If % Discount
	•	% value
	•	Max discount cap per bill (AED)
	•	Include/exclude VAT/service charge toggles

If Flat Discount
	•	AED value
	•	Min spend required

If BOGO
	•	Buy item/category + quantity
	•	Get item/category + quantity
	•	“Cheapest item free” toggle (common)

If Bundle / Meal Deal
	•	Bundle builder:
	•	Choose components (e.g., 1 main + 1 drink + 1 side)
	•	Bundle price OR % off
	•	Allow substitutions rules

If Free Item
	•	Trigger: min spend OR buy specific item
	•	Reward: select free item (or cheapest in category)

If Happy Hour pricing
	•	Time window required
	•	Applies to category/items
	•	Price override or % off

Block 3: Redemption & Stacking
	•	Allow with other offers? (stacking policy)
	•	Allow with loyalty redemption? yes/no
	•	Payment method restrictions (optional)

⸻

Row 2 — Right Panel (Limits, Approval, Preview) col-span-3

Card stack:

A) Limits & Caps
	•	Total redemptions limit
	•	Per customer limit (per day/week/month)
	•	Per bill limit (1 use per bill)
	•	Outlet limit (optional)

B) Approval Policy
	•	Requires approval if:
	•	discount % > threshold
	•	cap > threshold
	•	Approver role/user
	•	Notes required (on publish)

C) Test & Preview (Sandbox)

Inputs:
	•	Outlet
	•	Channel
	•	Customer tier/segment
	•	Bill amount + sample items
Output:
	•	Eligible? Yes/No + reason
	•	Discount amount
	•	Rule matched (priority)
	•	Conflicts with other offers (warning)

⸻

5) Promo Calendar (visual scheduling)

Offer Builder → Promo Calendar
	•	Month/week view
	•	Each offer appears as a bar across dates
	•	Filter by outlet, channel
	•	Drag to adjust dates (permission)
	•	Conflicts warning (too many auto-apply offers same day)

⸻

6) Professional “Offer governance” features
	•	Versioning
	•	Edit creates draft v2, publish replaces v1
	•	Audit log
	•	who changed rules, when, why
	•	Rollback
	•	revert to previous version (admin)
	•	Performance metrics
	•	redemptions, discount given, incremental sales (optional)

⸻

7) Integrations (must)
	•	ServePOS/WaiterGo: applies at billing time, shows “Offer applied” line
	•	Online/OrderBridge: same rule engine, channel-limited offers
	•	InsightX: offer ROI, redemption trends
	•	LedgerOne: optional “discount account” mapping
