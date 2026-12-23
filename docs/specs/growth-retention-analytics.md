a professional “Growth & Retention” analytics screen for DashDine OS → DineConnect → CRM & Loyalty → Growth & Retention, built for F&B (repeat rate, cohorts, RFM, churn risk), with Rose #F43F5E as the accent. Base UI: white, black text, gray borders.

⸻

1) What Growth & Retention should answer
	•	Are we gaining customers fast enough? (new vs returning)
	•	Are customers coming back? (repeat rate + time-to-return)
	•	Which outlets/channels retain better? (dine-in vs delivery vs online)
	•	Who is at risk of churn and why? (RFM + reasons)
	•	What’s the impact of loyalty & campaigns on retention?

⸻

2) Growth & Retention Home (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Growth & Retention
	•	Center: Date range + Outlet selector (All/outlet) + Channel selector
	•	Right: Export (Rose CTA PDF/Excel), Saved Views, Settings

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	1.	New customers
	2.	Returning customers
	3.	Repeat rate %
	4.	30-day retention %
	5.	Avg time-to-return (days)
	6.	Churn risk customers (count)

Clicking any KPI applies the relevant filter to tables below.

⸻

3) Core analytics blocks

Row 2 — Trend cards

A) Customer Growth Trend col-span-8 (320–380px)
	•	Trend lines/bars:
	•	New vs returning customers over time
	•	Toggle: daily/weekly/monthly
	•	Drilldown: click a period → list customers gained

B) Channel Mix & Retention col-span-4 (320–380px)
	•	Retention by channel:
	•	Dine-in / Delivery / Online / Aggregators
	•	Click channel → shows cohort breakdown

⸻

Row 3 — Cohort Retention + RFM

A) Cohort Retention Table col-span-7 (360–420px)
	•	Cohorts by first-visit month/week
	•	Columns: Week 0, Week 1, Week 2… or Month 0…Month 6
	•	Each cell shows retention % (heatmap style)

Controls above table:
	•	Cohort basis: First visit / First order
	•	Cohort window: weekly/monthly
	•	Metric: retention % / repeat purchases

B) RFM Segments Snapshot col-span-5 (360–420px)
	•	Tiles/mini-table:
	•	Champions (high freq, high spend)
	•	Loyal (high freq)
	•	Big spenders
	•	At risk (long time since last)
	•	Lost (90+ days inactive)
	•	Click segment → opens customer list + recommended actions

⸻

Row 4 — Churn Risk & Win-back

A) Churn Risk List col-span-8 (360–420px)

Table columns:
	•	Customer
	•	Last visit
	•	Visits (90d)
	•	Spend (90d)
	•	Favorite channel
	•	Churn score (0–100)
	•	Recommended action (chip)
Actions:
	•	Add to segment
	•	Launch win-back campaign
	•	Issue personalized offer (approval)

B) Win-back Effectiveness col-span-4 (360–420px)
	•	Campaigns win-back summary:
	•	contacted vs returned %
	•	avg discount cost vs revenue gained
	•	Button: “Create win-back automation”

⸻

4) Drilldowns (Right drawer patterns)

A) Cohort cell drilldown

When clicking a cohort cell:
	•	List of customers in that cohort who returned in that period
	•	Filter actions: export list, create segment, run campaign

B) Customer segment drilldown
	•	Top outlets visited
	•	Preferred items/categories
	•	Best channel to contact (WhatsApp vs SMS)
	•	Offers redeemed history

⸻

5) “Professional” features to add
	•	Loyalty impact toggle
	•	Compare retention for loyalty members vs non-members
	•	Offer/campaign overlay
	•	show promotions that ran during a dip or lift
	•	Return-time distribution
	•	histogram: 7/14/30/60-day return
	•	First-to-second purchase funnel
	•	% who made a second order within 30 days
	•	Outlet benchmarking
	•	outlet retention ranking with reason tags (service vs delivery)

⸻

6) Recommended “Actions” panel (very useful)

A small sticky widget (optional) offering:
	•	Create segment from current filter
	•	Launch campaign to segment
	•	Start automation (win-back / birthday)
	•	Export list