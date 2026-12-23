a professional “Gift Cards” design for DashDine OS → DineConnect → Loyalty → Gift Cards, built for F&B (sell at POS/online, redeem across outlets, track liability), with Rose #F43F5E as the accent. Base UI: white, black text, gray borders.

⸻

1) What Gift Cards must support (F&B-ready)

Types
	•	Digital gift card (QR/code)
	•	Physical gift card (pre-printed code / barcode)
	•	Corporate bulk gift cards (B2B)

Core features
	•	Sell gift cards (POS + online)
	•	Redeem part/full + balance carry
	•	Expiry rules + reminders
	•	Refund/void controls (anti-fraud)
	•	Multi-outlet redemption + optional outlet restrictions
	•	Liability reporting (LedgerOne-ready)

⸻

2) Gift Cards Home (12-column layout)

Row 0 — Sticky Top Bar (72px) col-span-12
	•	Left: Gift Cards
	•	Center: Search (card code / customer / phone)
	•	Right: Issue Gift Card (Rose CTA), Bulk Issue, Export, Settings

Row 1 — KPI tiles (6) each col-span-2 (96–112px)
	•	Active cards count
	•	Outstanding gift liability (balance)
	•	Sold (MTD)
	•	Redeemed (MTD)
	•	Expiring in 30 days
	•	Suspicious activity / holds

Row 2 — Filters (112px) col-span-12
	•	Status: Active / Redeemed / Expired / Voided / On Hold
	•	Channel: POS / Online / Manual / Corporate
	•	Outlet scope
	•	Denomination
	•	Expiry window (7/30/90)
	•	Issued by
	•	“Has owner” (linked customer) toggle

Row 3 — Gift Cards Table col-span-12 (720–860px)

Columns:
	•	Card Code (masked) / QR icon
	•	Type (Digital/Physical/Corporate)
	•	Denomination
	•	Current Balance
	•	Expiry Date
	•	Status
	•	Linked Customer (optional)
	•	Issued/Sold Date
	•	Last Redemption
	•	Actions: View / Redeem / Hold / Void (permission)

Right drawer (row click):
	•	Card details + transaction ledger + audit log + resend link (digital)

⸻

3) Gift Card Programs (Denominations & Rules) — Settings screen

Gift Cards → Programs (recommended)

Program list (12-col)
	•	Program name (e.g., “DashDine Gift Card UAE”)
	•	Currency
	•	Allowed outlets
	•	Expiry policy (none/12 months)
	•	Denominations (50/100/200/500)
	•	Allow custom amount toggle
	•	Discount on sale (optional corporate)
	•	Status

Program editor
	•	Expiry rule:
	•	none / fixed date / X months from purchase
	•	Redemption rules:
	•	partial redemption allowed (default yes)
	•	min redemption amount (optional)
	•	Fraud controls:
	•	max issuance per staff/day
	•	void requires manager PIN
	•	Communication templates:
	•	SMS/WhatsApp gift card delivery message

⸻

4) Issue / Sell Gift Card (Create screen)

Row 0 — Sticky Header (72px) col-span-12
	•	Left: Back + Issue Gift Card
	•	Center: Program + Status (Draft/Issued)
	•	Right: Save Draft, Issue / Sell (Rose CTA), Require Approval (auto)

Row 1 — Sale Meta (112px) col-span-12
	•	Customer (optional) + recipient name
	•	Recipient phone/email (for digital delivery)
	•	Program selector
	•	Amount (denomination dropdown or custom)
	•	Expiry (auto from program, editable with permission)
	•	Notes (optional)

Row 2 — Split
	•	col-span-8 Delivery & Message card
	•	Delivery method: QR link / Code only / Print
	•	Message template + personalization
	•	Schedule send (optional)
	•	col-span-4 Payment card (if sold here)
	•	Payment method (cash/card/online)
	•	Confirm sale
	•	Print receipt

Output
	•	Generates:
	•	Gift card code + QR
	•	Gift card ledger entry “Issued/Sold”
	•	Optional: send message to recipient instantly

⸻

5) Redeem Gift Card (POS + Online)

ServePOS / WaiterGo payment screen
	•	“Apply Gift Card” button
	•	Input:
	•	Scan QR / enter code
	•	Shows:
	•	Card balance, expiry, status
	•	Apply amount:
	•	default = min(balance, amount due)
	•	Confirmation + audit:
	•	who redeemed, which invoice, how much

DashDine Online checkout
	•	“Use gift card” section
	•	Enter code → validate → apply amount
	•	Remaining payable updates live

⸻

6) Gift Card Ledger (Transaction history)

Every card has a mini-ledger:
	•	Issue/Sale
	•	Redemption(s)
	•	Adjustments
	•	Void / reversal

Columns:
	•	Date | Type | Reference (invoice/order) | Amount | Balance | Actor

⸻

7) Fraud controls (must-have for gift cards)
	•	Status controls:
	•	Active / On hold / Voided
	•	Actions requiring manager PIN:
	•	void after partial use
	•	extend expiry
	•	manual balance adjustment
	•	Rate limits:
	•	max number of cards issued per cashier per shift
	•	Audit log always attached

⸻

8) LedgerOne accounting (recommended)

Gift cards are liabilities until redeemed.

On sale:
	•	Dr Cash/Bank/Card
	•	Cr Gift Card Liability

On redemption:
	•	Dr Gift Card Liability
	•	Cr Sales/AR split (or reduce invoice payable depending on posting model)

On expiration (breakage) (policy-based):
	•	Dr Gift Card Liability
	•	Cr Other Income (Breakage)

⸻

9) Premium additions (optional)
	•	Corporate bulk issuance:
	•	upload CSV of recipients + amounts
	•	generate codes + send in batch
	•	Gift card marketplace page (online)
	•	“Gift card wallet” in customer profile
	•	Auto reminders before expiry
