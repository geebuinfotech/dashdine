a finance-grade / ops-grade “NPS Analytics” screen for DashDine OS → DineConnect → CRM & Loyalty → NPS Analytics, built for multi-outlet F&B, with Rose #F43F5E as the accent. Base UI: white, black text, gray borders.

⸻

1) What NPS Analytics should answer
	•	What’s our NPS score and how it changes over time?
	•	Which outlets / dayparts / channels drive detractors?
	•	What are the top reasons (service, food, speed, delivery)?
	•	Are we closing the loop (ticket response time, resolution impact)?
	•	Which customers are churn risk vs promoters (segment export)?

⸻

2) NPS Analytics Home (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: NPS Analytics
	•	Center: Date range + Outlet selector (All/outlet) + Channel selector
	•	Right: Export (Rose CTA dropdown PDF/Excel), Saved Views, Settings

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	1.	NPS Score (Promoters% − Detractors%)
	2.	Total responses
	3.	Response rate %
	4.	Promoters %
	5.	Passives %
	6.	Detractors %

Clicking any tile filters the response table and charts below.

⸻

3) NPS Trends + Breakdown

Row 2

A) Trend Chart Card col-span-8 (320–380px)
	•	NPS over time (daily/weekly)
	•	Toggle: Daily / Weekly / Monthly
	•	Overlay: Campaign days (optional)
	•	Tooltip shows: responses, promoters/passives/detractors

B) Breakdown Card col-span-4 (320–380px)
	•	NPS by:
	•	Outlet
	•	Channel (Dine-in QR / Receipt / Online / Delivery)
	•	Daypart (Breakfast/Lunch/Dinner)
	•	Dropdown to switch dimension
	•	“View ranking” button

⸻

4) Drivers: Reasons & Themes

Row 3

A) Reasons Distribution col-span-7 (320–380px)
	•	Multi-select reason tags (from survey):
	•	Food quality, Service, Speed, Cleanliness, Price, Delivery, Packaging, Accuracy
	•	Show top reasons for detractors (default)
	•	Toggle: Detractors / Promoters / All

B) Keyword Insights col-span-5 (320–380px)
	•	Top keywords from comments (basic extraction)
	•	Sentiment chips (optional)
	•	Click keyword → filters responses table

⸻

5) Outlet & Staff Impact (F&B operational lens)

Row 4

A) Outlet Leaderboard col-span-6 (360–420px)

Table:
	•	Outlet | NPS | Responses | Detractors% | Trend vs prev | Tickets open
Row click → opens outlet drilldown drawer

B) Service Recovery Impact col-span-6 (360–420px)
	•	Ticket SLA metrics:
	•	Avg first response time
	•	Avg resolution time
	•	% resolved within SLA
	•	“NPS after resolution” metric (optional)
	•	Correlation card:
	•	“Resolved within 4h: +X NPS improvement” (if you compute)

⸻

6) Responses Table (drilldown-ready)

Row 5 — Responses Table col-span-12 (720–860px)

Filters above table:
	•	Rating band: Promoter/Passive/Detractor
	•	Outlet, channel, daypart
	•	Has ticket (yes/no)
	•	Assigned owner
	•	Search (customer, order, keywords)

Columns:
	•	Date/time
	•	Outlet
	•	Channel
	•	NPS score (0–10)
	•	Band (Promoter/Passive/Detractor)
	•	Tags/reasons
	•	Comment snippet
	•	Customer (masked)
	•	Linked order/invoice (if available)
	•	Ticket status (None/Open/Resolved)
	•	Actions: View / Create ticket / Tag / Export

Right drawer (on row click):
	•	Full response
	•	Context: items ordered, staff, order type
	•	Ticket timeline + compensation (if any)

⸻

7) Outlet Drilldown Drawer (480–520px)

Tabs:
	1.	Snapshot (NPS, detractors%, trend)
	2.	Daypart breakdown
	3.	Top reasons
	4.	Open tickets + SLA
	5.	Actions:
	•	Create improvement task (optional)
	•	Export detractors list
	•	Send win-back campaign to detractors (DineConnect Campaigns shortcut)

⸻

8) Saved Views to ship
	•	“Detractors today”
	•	“Delivery channel detractors”
	•	“Low NPS outlets this week”
	•	“Tickets SLA breached + detractor”
	•	“Promoters for review request”

⸻

9) Professional add-ons (optional but strong)
	•	Cohort NPS (new customers vs returning)
	•	Before/after promo comparison
	•	Menu item correlation (item complaints → detractor NPS)
	•	KDS correlation (long prep times → lower NPS)
	•	Auto-segmentation:
	•	Promoters → “Advocates” segment
	•	Detractors → “At-risk” segment
