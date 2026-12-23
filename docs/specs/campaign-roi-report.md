a professional “Campaign ROI” screen for DashDine OS → DineConnect → CRM & Loyalty → Reports → Campaign ROI, built for F&B marketing accountability (revenue uplift vs discount cost), with Rose #F43F5E accent. Base UI: white, black text, gray borders.

⸻

1) What Campaign ROI must measure (F&B reality)

For each campaign (WhatsApp/SMS/Email + attached offer/reward), show:
	•	Audience size (sent/delivered)
	•	Engagement (clicks/CTR)
	•	Conversions (orders, first orders, returning orders)
	•	Redemptions (coupon used / wallet used / points used)
	•	Revenue attributed (net sales from converted orders)
	•	Cost of campaign
	•	messaging cost (SMS/WhatsApp)
	•	discounts given
	•	wallet credit / points value
	•	ROI
	•	ROI% = (Incremental Profit or Revenue − Cost) / Cost
	•	Optional: Contribution margin (if COGS available)

⸻

2) Campaign ROI Home (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Campaign ROI
	•	Center: Date range + Outlet scope + Channel filter
	•	Right: Export (Rose CTA PDF/Excel), Saved Views, Settings (attribution)

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	1.	Total campaigns (period)
	2.	Revenue attributed
	3.	Discount/reward cost
	4.	Messaging cost
	5.	Net ROI% (period)
	6.	Avg conversion rate %

⸻

3) Portfolio view (compare campaigns)

Row 2

A) ROI Leaderboard col-span-8 (360–420px)

Table columns:
	•	Campaign name
	•	Channel
	•	Audience
	•	Orders attributed
	•	Revenue attributed
	•	Discount cost
	•	Messaging cost
	•	ROI%
	•	Status
Actions: View details

Features:
	•	Sort by ROI%, revenue, conversion
	•	Quick tags: Win-back / Birthday / Promo

B) ROI Breakdown col-span-4 (360–420px)

Switchable mini breakdown:
	•	ROI by channel (WhatsApp vs SMS vs Email)
	•	ROI by outlet
	•	ROI by segment/tier

⸻

4) Campaign Detail ROI (drilldown view)

When selecting a campaign → opens detail page or right drawer.

Row 0 (sticky)
	•	Campaign name + status
	•	Buttons: Export, Duplicate, Open Campaign

Row 1 — Funnel KPIs (6 tiles)
	•	Sent
	•	Delivered
	•	Clicked
	•	Converted (orders)
	•	Redeemed
	•	Revenue

Row 2 — ROI cards
	•	col-span-4 Revenue & Orders
	•	Gross sales, net sales, avg ticket
	•	New vs returning customers
	•	col-span-4 Costs
	•	Discount amount
	•	Wallet credit value
	•	Points value (converted)
	•	Messaging cost
	•	col-span-4 ROI Summary
	•	ROI% (revenue-based)
	•	Profit estimate (if margin available)
	•	Break-even orders count

Row 3 — Attribution table col-span-12

Table columns:
	•	Order date/time
	•	Customer
	•	Outlet
	•	Channel
	•	Order total
	•	Discount/reward used
	•	Attribution reason:
	•	clicked link
	•	used coupon code
	•	auto-applied offer
	•	wallet credit applied
Actions: View order

⸻

5) Attribution rules (must be configurable)

In Settings (top right):
	•	Attribution window:
	•	24h / 3 days / 7 days / 14 days
	•	Attribution logic:
	1.	Coupon redeemed → attribute
	2.	Campaign link clicked → attribute orders within window
	3.	Wallet/points issued by campaign → attribute redemption order
	4.	Control group (optional)

Add option:
	•	First-touch vs last-touch for multiple campaigns

⸻

6) Incremental ROI (premium but powerful)

To avoid inflated ROI, include an incremental uplift mode:
	•	Create a holdout/control group (e.g., 10% not messaged)
	•	Incremental revenue = (conversion rate treated − conversion rate control) × audience × avg ticket
	•	Incremental ROI% calculated on uplift revenue

UI toggle:
	•	Attributed ROI | Incremental ROI

⸻

7) F&B-specific breakdowns (make it “real ERP marketing”)
	•	ROI by daypart (breakfast/lunch/dinner)
	•	ROI by order type (dine-in/delivery/online)
	•	ROI by category purchased (Beverage promo drove mains?)
	•	Repeat rate uplift (did win-back customers return again?)

⸻

8) Exports (finance-friendly)
	•	PDF executive summary (campaign + ROI + chart + notes)
	•	Excel detailed (orders list + cost breakdown)
	•	Include parameters used (window, attribution model)