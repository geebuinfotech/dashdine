a professional “Wallet Credit” design for DashDine OS → DineConnect → Loyalty → Wallet Credit, built for F&B (refunds, deposits, store credit, gift credit), with Rose #F43F5E as the accent. Base UI: white, black text, gray borders.

⸻

1) What “Wallet Credit” must support

Wallet types (recommended)
	•	Store Credit (manual credit / goodwill)
	•	Refund Credit (returns/refunds converted to wallet)
	•	Advance/Deposit (catering deposits / reservations)
	•	Promotional Credit (expiring)
	•	Gift Card Balance (optional separate, but can share engine)

Key rules
	•	Credit issuance & expiry
	•	Redeem at POS / Online ordering
	•	Partial redemption + balance carry
	•	Reversal on cancelled orders (optional)
	•	Approval for high credits
	•	LedgerOne-ready liability tracking (optional)

⸻

2) Wallet Credit Home (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Wallet Credit
	•	Center: Search (customer / phone / wallet ref)
	•	Right: Issue Credit (Rose CTA), Import, Export, Settings

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	•	Total wallet liability (current balance)
	•	Credits issued (MTD)
	•	Credits redeemed (MTD)
	•	Expiring in 30 days
	•	Active customers with wallet
	•	Holds/Disputes (if enabled)

Row 2 — Filters (112px) col-span-12
	•	Outlet scope (All/outlet)
	•	Wallet type: Store/Refund/Deposit/Promo/Gift
	•	Status: Active/Expired/Voided
	•	Expiry window (7/30/90)
	•	Issued by (user)
	•	Channel: POS/Online/Manual
	•	Amount range

Row 3 — Wallet Ledger Table col-span-12 (720–860px)

Columns:
	•	Date
	•	Customer
	•	Wallet Type (badge)
	•	Reference (Invoice/Return/Receipt/Campaign)
	•	Credit (issued)
	•	Debit (redeemed)
	•	Balance (running)
	•	Expiry date
	•	Status
	•	Actions: View customer / View transaction / Void (permission)

Right drawer (row click):
	•	Transaction details + audit + links (return/credit note/invoice)

⸻

3) Issue Credit Screen (Create Wallet Credit)

Row 0 — Sticky Header (72px) col-span-12
	•	Left: Back + Issue Wallet Credit
	•	Center: Status chip (Draft/Posted)
	•	Right: Save Draft, Issue Credit (Rose CTA), Require Approval (auto)

Row 1 — Credit Meta (112px) col-span-12
	•	col-span-4 Customer selector (required)
	•	col-span-2 Wallet type (Store / Refund / Deposit / Promo)
	•	col-span-2 Amount
	•	col-span-2 Expiry (None / date)
	•	col-span-2 Outlet scope (All / specific outlet)

Row 2 — Details split
	•	col-span-8 Reason & Source (card)
	•	Reason dropdown: goodwill, complaint, refund, deposit, marketing
	•	Source link (optional): Invoice / Return / Campaign
	•	Notes (required if goodwill/refund override)
	•	Attachments (optional)
	•	col-span-4 Controls (sticky)
	•	Approval required? (yes/no)
	•	Max redeem per bill (% or AED)
	•	Stackable with coupons (toggle)
	•	Allowed channels: POS/Online/Delivery
	•	Issue confirmation summary

Pro option: “Schedule credit” (effective date) for promo credits.

⸻

4) Customer Wallet Screen (inside Customer Profile)

Customer Profile → Loyalty → Wallet

Layout
	•	Balance card (big number)
	•	Expiring soon card
	•	“Issue credit” button (permission)
	•	Wallet transactions list (credit/debit running balance)
	•	Restrictions shown as chips (POS only, expires date)

⸻

5) Redemption UX (POS + Online)

ServePOS / WaiterGo
	•	Payment screen shows: Apply Wallet
	•	Available balance
	•	Input amount (default max allowed)
	•	Requires PIN if override above cap (optional)

DashDine Online
	•	Checkout shows:
	•	“Use wallet credit” toggle
	•	slider/input amount
	•	remaining payable updated live

⸻

6) Controls & audit (professional)
	•	Maker-checker approval for:
	•	goodwill credits above threshold
	•	no-source credits (not linked to return/invoice)
	•	extending expiry
	•	Void/Reverse credit:
	•	only if unused or by creating reversal entry
	•	Full audit log:
	•	issued by, approved by, reason, changes

⸻

7) LedgerOne integration (optional but recommended)

Two accounting models:

A) Liability model (best for finance)
	•	When credit is issued:
	•	Dr Sales Returns / Expense (or refund account)
	•	Cr Wallet Liability
	•	When redeemed:
	•	Dr Wallet Liability
	•	Cr Sales/AR/Payment split (depending on flow)

B) AR-negative model (simpler)
	•	Wallet acts like negative AR for customer (less clean for reporting)

⸻

8) Extra “premium” features
	•	Wallet credit campaigns (promo credit to segments)
	•	Fraud controls:
	•	cap wallet issuance per staff/day
	•	block staff issuing credit to themselves
	•	Auto-credit on bad feedback ticket resolution (Pulse → DineConnect)