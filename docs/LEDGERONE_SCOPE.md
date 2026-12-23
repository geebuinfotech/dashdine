# DashDine LedgerOne (Accounting) - Professional ERP-Grade Scope

**Brand Identity:** Finance-grade accounting platform with clean tables, strict approvals, posting controls, and complete audit trails.

**Color Scheme:** 
- Primary: #0B1220 (Navy)
- Secondary: #111C33 (Dark Blue)
- CTA/Highlights: #F59E0B (Saffron)
- Success: #10B981 (Green)
- Warning: #F59E0B (Amber)
- Error: #EF4444 (Red)
- Background: White (#FFFFFF)
- Text: Black (#000000)

---

## 1. FINANCE DASHBOARD

### 1.1 Layout Specification (12-Column Grid)

**Row 0 - Header Bar (72px)**
- col-span-12
- Logo + "LedgerOne" branding
- Fiscal period selector (FY 2024-25, Period: Jan 2025)
- Quick actions: New Journal, Receipt, Payment
- Notifications bell (unreconciled items, pending approvals)
- User menu

**Row 1 - KPI Strip (6 tiles, each col-span-2, height 112px)**
1. **Today's Cash Position**
   - Opening + Inflow - Outflow = Closing
   - Color: Green if positive, Red if negative
   
2. **MTD Revenue**
   - POS + Back Office
   - vs Last Month (%)
   
3. **AR Outstanding**
   - Total receivables
   - Overdue amount (red badge)
   
4. **AP Outstanding**
   - Total payables
   - Due this week (amber badge)
   
5. **Bank Balance**
   - All accounts total
   - Unreconciled items count
   
6. **VAT Position**
   - Payable (red) / Receivable (green)
   - Current period

**Row 2 - Main Dashboard (Split 8:4)**

**Left Panel (col-span-8, height 400px)**
- **Cash Flow Chart (Last 7 days)**
  - Stacked area: Cash In / Cash Out / Net
  - Breakdown by channel (POS/Online/Back Office)
  - Hover tooltips with daily details

**Right Panel (col-span-4, height 400px)**
- **Alerts & Actions**
  - ⚠️ Negative cash balance (Outlet: Branch 2)
  - ⚠️ 15 items unreconciled > 30 days
  - ⚠️ 3 vouchers pending approval
  - ⏰ Period close due: Jan 31, 2025
  - Each with "View" or "Action" link

**Row 3 - Quick Stats (Split 4:4:4)**

**Outstanding AR by Age (col-span-4, height 280px)**
- Table: 0-30 / 31-60 / 61-90 / 90+ days
- Bar chart visualization
- Click → Customer Aging report

**Outstanding AP by Due Date (col-span-4, height 280px)**
- Table: Overdue / Due this week / Due this month / Later
- Amount + vendor count
- Click → Vendor Aging report

**Bank Accounts (col-span-4, height 280px)**
- List of bank accounts with balances
- Last reconciled date
- Unreconciled items count
- "Reconcile" CTA button per account

**Row 4 - Recent Activity (col-span-12, height 320px)**
- Last 10 transactions (JV/Receipt/Payment/Contra)
- Columns: Date, Type, Doc No, Narration, Amount, Status, Approver
- Status badges: Draft / Posted / Approved / Rejected
- Click row → View detail drawer

---

## 2. MASTERS

### 2.1 Chart of Accounts (COA)

**UI: Tree Structure + Table View**

**Top Bar:**
- Search account
- Filter: Group / Active / Inactive
- Actions: Add Account Group, Add Account, Import COA, Export
- Settings: Opening balances, Enable cost centers

**Left Sidebar (col-span-3) - Account Groups Tree:**
```
📊 Assets
  ├─ 💰 Current Assets
  │   ├─ 🏦 Cash & Bank
  │   ├─ 👥 Accounts Receivable
  │   ├─ 📦 Inventory
  │   └─ 💵 Prepaid Expenses
  ├─ 🏢 Fixed Assets
  │   ├─ 🍽️ Kitchen Equipment
  │   ├─ 🪑 Furniture & Fixtures
  │   └─ 📱 Technology
  └─ 📄 Intangible Assets

📈 Liabilities
  ├─ 💳 Current Liabilities
  │   ├─ 👥 Accounts Payable
  │   ├─ 💰 Short Term Loans
  │   ├─ 🧾 VAT Payable
  │   └─ 💵 Advance Receipts
  └─ 💼 Long Term Liabilities

💎 Equity
  ├─ 💰 Share Capital
  ├─ 📊 Retained Earnings
  └─ 💵 Current Year Profit

📊 Income
  ├─ 🍽️ Food Sales
  ├─ ☕ Beverage Sales
  ├─ 🎉 Catering Revenue
  └─ 💰 Other Income

💸 Expenses
  ├─ 🛒 COGS - Food
  ├─ 🛒 COGS - Beverage
  ├─ 👥 Staff Salaries
  ├─ 🏢 Rent & Utilities
  ├─ 📱 Marketing
  └─ 💼 Admin Expenses
```

**Right Panel (col-span-9) - Account List Table:**
- Columns: Code, Name, Group, Type, Sub-ledger, Balance, Status, Actions
- Sub-ledger types: Customer / Vendor / Staff / None
- Edit inline or open detail modal
- Bulk operations: Activate/Deactivate, Assign cost center

**Account Detail Modal:**
- Account Code (auto-generated or manual)
- Account Name (EN + Local)
- Parent Group
- Account Type: Debit / Credit
- Sub-ledger: None / Customer / Vendor / Staff
- Cost Center enabled: Yes / No
- Opening Balance (Dr/Cr + as at date)
- Tax Mapping: Default tax code for this account
- Status: Active / Inactive
- Narration/Notes

---

### 2.2 Ledgers (Sub-ledgers)

**Customer Ledger:**
- Customer Code, Name, Company
- Group: VIP / Corporate / Walk-in / Online
- Credit Limit
- Credit Terms: Net 7/15/30/45/60/90
- Payment Terms: Cash / Card / Credit / Mixed
- Credit Block: Yes / No (reason)
- Contact: Phone, Email, Address
- TRN (Tax Registration Number) for B2B
- Linked GL Account (auto from COA Customer group)
- Opening Balance (Dr/Cr)

**Vendor Ledger:**
- Vendor Code, Name, Company
- Category: Food / Beverage / Equipment / Service
- Payment Terms: Net 7/15/30/45/60
- TRN
- Bank Details (for payments)
- Linked GL Account (auto from COA Vendor group)
- Opening Balance (Dr/Cr)

**Staff Ledger (for advances/reimbursements):**
- Staff Code, Name, Department
- Designation
- Advance Limit
- Bank Details
- Linked GL Account

**Bank Ledger:**
- Bank Name, Account No
- Account Type: Current / Savings / Card Clearing / Gateway Clearing
- Currency
- Cheque series (start/end)
- Signatories
- Linked GL Account

**Cash Ledger:**
- Cash Drawer Name (Outlet + Terminal)
- Opening Float
- Linked GL Account

---

### 2.3 Tax Setup (VAT UAE Focus)

**Tax Rates:**
- Standard Rate: 5% (UAE VAT)
- Zero Rate: 0% (exports, international services)
- Exempt: N/A (healthcare, education)
- Out of Scope: N/A (free zones)

**Tax Codes:**
- SR-5: Standard Rated 5%
- ZR: Zero Rated
- EX: Exempt
- OS: Out of Scope

**Tax Rules by Transaction Type:**
- POS Sales: SR-5 (default)
- Catering B2B: SR-5
- Export: ZR
- Healthcare catering: EX

**Tax Mapping:**
- Item Master → Default Tax Code
- Customer → Override Tax Code (for exempt customers)
- Outlet → Default Tax Code

---

## 3. VOUCHERS & TRANSACTIONS

### 3.1 Journal Voucher (JV)

**Layout: Full-Screen Modal / Drawer (720px)**

**Header Section:**
- JV No: Auto / Manual entry
- JV Date: Date picker
- Reference: External ref (e.g., PO-123)
- Narration: Brief description
- Attachment: Upload PDF/Image (invoice, slip)
- Cost Center: Outlet / Department (optional)
- Status: Draft / Posted / Approved
- Template: Load from saved templates

**Journal Lines Table:**
- Columns: #, Account (searchable dropdown), Narration, Cost Center, Debit, Credit, Actions
- Add Line button (+ icon)
- Auto-balance checker (Debit = Credit)
- Running total footer: Total Dr, Total Cr, Difference

**Template Selector:**
- Monthly Rent
- Depreciation
- Utility Bills
- Inter-outlet Transfer
- Save Current as Template

**Footer Actions:**
- Save as Draft
- Post (requires approval if > threshold)
- Save & Create Recurring (monthly/quarterly)
- Cancel

**Maker-Checker Workflow:**
- If Amount > AED 10,000 OR Backdated > 7 days → Requires approval
- Approval notification to Finance Manager
- Approver can View/Approve/Reject with reason
- Locked after posting (only reversal entry allowed)

---

### 3.2 Receipt Voucher

**Layout: Drawer (580px)**

**Header:**
- Receipt No: Auto
- Receipt Date
- Receipt Mode: Cash / Bank / Card / Cheque
- Bank/Cash Account: Dropdown
- Amount Received

**Customer Section:**
- Customer: Searchable dropdown
- Outstanding Balance (display only)
- Auto-allocation: Yes / No toggle

**Cheque Details (if Cheque mode):**
- Cheque No
- Cheque Date
- Bank Name
- PDC (Post-Dated): Yes / No
- Cheque Status: Pending / Cleared / Bounced

**Allocation Table:**
- Columns: Invoice No, Date, Outstanding, Allocate Amount
- Auto-allocate button (oldest first)
- Unallocated amount → Customer Credit Balance

**Footer:**
- Total Received
- Total Allocated
- Balance (Unallocated)
- Print Receipt (thermal/A4)
- Post button

---

### 3.3 Payment Voucher

**Layout: Drawer (580px)**

**Header:**
- Payment No: Auto
- Payment Date
- Payment Mode: Cash / Bank / Cheque
- Bank/Cash Account
- Amount Paid

**Payee Section:**
- Payee Type: Vendor / Staff / Other
- Payee: Searchable dropdown
- Outstanding (if Vendor)

**Cheque Details (if Cheque mode):**
- Cheque No (from series)
- Cheque Date
- Print Cheque: Yes / No
- Signatory: Dropdown

**Allocation Table (if Vendor):**
- Columns: Bill No, Date, Outstanding, Allocate Amount
- Auto-allocate button

**Expense Details (if Staff/Other):**
- Expense GL Account
- Narration
- Cost Center

**Footer:**
- Total Payment
- Total Allocated (if applicable)
- Print Payment Voucher
- Post button

---

### 3.4 Contra Voucher

**Layout: Simple Form (480px)**

**Types:**
- Cash → Bank (Cash Deposit)
- Bank → Cash (Cash Withdrawal)
- Bank → Bank (Inter-bank Transfer)
- Cash → Cash (Cash Drawer Transfer)

**Fields:**
- Contra No: Auto
- Date
- From Account: Dropdown
- To Account: Dropdown
- Amount
- Narration
- Reference
- Post button

**Use Cases:**
- Daily cash deposit from POS
- Petty cash withdrawal
- Inter-outlet cash transfer

---

### 3.5 Credit/Debit Notes (Accounting View)

**Integration with BillPro:**
- Credit Note created in BillPro → Auto-creates accounting entry
- Shows: Original Invoice, Return details, VAT reversal
- Posting preview before confirming
- Manual adjustment option (with approval)

**Accounting Entry:**
- Dr: Sales Returns & Allowances
- Dr: VAT Payable (reversal)
- Cr: Accounts Receivable / Cash

---

## 4. BANKING SUITE

### 4.1 Bank Account Management

**Bank Account List (Table View):**
- Columns: Bank Name, Account No, Type, Balance, Last Reconciled, Unreconciled Items, Status, Actions

**Bank Account Detail:**
- Bank Name
- Account No
- Account Type: Current / Savings / Card Clearing / Gateway Clearing
- Currency
- GL Account Link
- Cheque Series: Start No, End No, Current No
- Signatories: Primary, Secondary (with specimen signatures)
- Auto-reconciliation rules: Enabled / Disabled

---

### 4.2 Bank Reconciliation System (BRS)

**Layout: Split Screen (8:4)**

**Left Panel (col-span-8) - Reconciliation Workspace:**

**Top Section:**
- Bank Account: Dropdown
- Statement Period: From - To
- Opening Balance (as per bank)
- Closing Balance (as per bank)
- Import Statement: Upload CSV/Excel
- Auto-match button

**Matching Table (Two Lists Side-by-Side):**

**Bank Statement (Left):**
- Columns: Date, Description, Ref, Debit, Credit, Match Status
- Green highlight: Auto-matched
- Yellow highlight: Suggested match
- Gray: Unmatched

**Book Entries (Right):**
- Columns: Date, Doc Type, Doc No, Narration, Debit, Credit, Match Status
- Same color coding
- Drag & drop to match

**Match Actions:**
- Auto-match: By amount + date window (±3 days)
- Match by reference (Doc No in bank description)
- Manual match: Select from both lists
- Split match: One bank entry → Multiple book entries
- Many-to-one: Multiple bank entries → One book entry

**Right Panel (col-span-4) - Reconciliation Summary:**

**Reconciliation Statement:**
```
Balance as per Bank:         AED 125,450.00
Add: Deposits not in bank:   AED 5,200.00
Less: Cheques not presented: AED 8,300.00
Balance as per Books:        AED 122,350.00
```

**Unreconciled Items:**
- Tab 1: Bank entries not in books
  - Mark as: Deposit in transit / Bank charges / Interest / Unidentified
- Tab 2: Book entries not in bank statement
  - Mark as: Cheque not presented / Deposit in transit / Entry error

**Actions:**
- Create adjustment entry (for bank charges, interest)
- Mark as reconciled
- Save reconciliation
- Export reconciliation report

---

### 4.3 Cheque Management & Printing

**Cheque Book Setup:**
- Bank Account
- Cheque Series: From 000001 To 000100
- Current Cheque No
- Cheque Format: Select bank template

**Cheque Designer (Visual Editor):**
- Template selector: Emirates NBD / ADCB / FAB / Mashreq / RAK Bank / Custom
- Alignment calibration:
  - Payee line: X: 50mm, Y: 30mm
  - Date: X: 150mm, Y: 30mm
  - Amount figures: X: 150mm, Y: 45mm
  - Amount in words: X: 20mm, Y: 60mm
- Test print option
- Multi-language: Amount in words (EN/AR)
- A/C Payee crossing: Yes / No

**Cheque Printing Flow:**
1. Payment Voucher → "Print Cheque" selected
2. Preview modal opens:
   - Payee: [Vendor Name]
   - Date: [Payment Date]
   - Amount: AED [Amount]
   - Amount in words: [Dirham... Only]
   - Cheque No: [Auto from series]
3. Print button → Thermal/A4 printer
4. Cheque marked as "Printed"
5. Reprint requires manager PIN + reason

**PDC (Post-Dated Cheque) Tracking:**

**PDC Register (Table View):**
- Type: Issued / Received
- Columns: Cheque No, Date, Payee/Payer, Amount, Due Date, Status, Bank, Actions
- Status: Pending / Presented / Cleared / Bounced / Cancelled
- Filter: By status, by due date range, by bank

**PDC Actions:**
- Present cheque (mark as presented to bank)
- Clear cheque (update status + create receipt/payment entry)
- Bounce cheque (create bounce entry + notify customer)
- Cancel cheque (with approval + reason)

**PDC Alerts:**
- Cheques due in 7 days
- Cheques overdue (not presented)
- Bounced cheques follow-up

---

## 5. PERIOD CLOSE & CONTROLS

### 5.1 Fiscal Year & Period Setup

**Fiscal Year:**
- FY Code: FY-2024-25
- Start Date: April 1, 2024
- End Date: March 31, 2025
- Status: Open / Closed

**Periods:**
- 12 periods (Apr 2024 to Mar 2025)
- Each period status: Open / Locked / Closed
- Current active period: Jan 2025

---

### 5.2 Posting Rules & Controls

**Document States:**
- Draft: Editable, not in GL
- Posted: In GL, visible in reports
- Approved: Locked, cannot edit (only reversal allowed)
- Cancelled: Marked cancelled (audit trail preserved)

**Posting Controls:**
- Backdated posting (> 7 days): Requires approval
- Future posting: Allowed with warning
- Cross-period posting: Requires approval
- Posting to closed period: Not allowed (only reversal entries)

**Auto-posting Rules (from BillPro/ServePOS):**
- Invoice posted → Auto-creates accounting entry (Draft)
- Requires "Confirm Posting" in Finance module
- Batch posting: All outlet invoices for a day

---

### 5.3 Month-End Checklist

**Checklist Interface:**
- Period: Jan 2025
- Due Date: Jan 31, 2025

**Tasks:**
- [ ] All outlet POS settlements posted (3/5 complete)
- [ ] All BillPro invoices posted (156/156 complete)
- [ ] Stock posting complete (StockIQ → COGS)
- [ ] Bank reconciliation complete (2/3 banks done)
- [ ] VAT report reviewed & exported
- [ ] Outstanding AR/AP reviewed
- [ ] Manual adjustments posted (depreciation, accruals)
- [ ] Trial balance verified (Dr = Cr)

**Actions:**
- Send reminders to outlet managers
- View pending items
- Lock period (after all checks)

**Period Lock:**
- Prevents new entries in locked period
- Only reversal entries allowed (with approval)
- All reports become "final"

---

## 6. REPORTS CENTER

### 6.1 Statutory / Core Reports

**Trial Balance:**
- Layout: Clean table
- Columns: Account Code, Account Name, Opening Dr, Opening Cr, Period Dr, Period Cr, Closing Dr, Closing Cr
- Grouping: By account group
- Filters: As at date, Cost center, Group
- Export: Excel / PDF
- Drill-down: Click account → Ledger detail

**Profit & Loss:**
- Layout: Hierarchical
- Structure:
  ```
  INCOME
    Food Sales
    Beverage Sales
    Catering Revenue
    Other Income
  Total Income
  
  COST OF GOODS SOLD
    Food COGS
    Beverage COGS
  Total COGS
  
  Gross Profit
  
  OPERATING EXPENSES
    Staff Salaries
    Rent & Utilities
    Marketing
    Admin Expenses
  Total Operating Expenses
  
  EBITDA
  Depreciation
  EBIT
  Interest
  Net Profit Before Tax
  VAT
  Net Profit After Tax
  ```
- Comparison: MTD vs Last Month, YTD vs Last Year
- Filters: Date range, Cost center (outlet-wise P&L)
- Export: Excel / PDF

**Balance Sheet:**
- Layout: Hierarchical
- Structure:
  ```
  ASSETS
    Current Assets
      Cash & Bank
      Accounts Receivable
      Inventory
      Prepaid Expenses
    Fixed Assets
      Kitchen Equipment
      Furniture & Fixtures
      Technology
    Total Assets
  
  LIABILITIES
    Current Liabilities
      Accounts Payable
      Short Term Loans
      VAT Payable
    Long Term Liabilities
    Total Liabilities
  
  EQUITY
    Share Capital
    Retained Earnings
    Current Year Profit
    Total Equity
  
  Total Liabilities & Equity
  ```
- As at date
- Comparison: vs Last Quarter, vs Last Year
- Export: Excel / PDF

**Cash Flow Statement:**
- Layout: Standard indirect method
- Sections:
  - Operating Activities
  - Investing Activities
  - Financing Activities
- Period: MTD / QTD / YTD
- Export: Excel / PDF

**General Ledger:**
- Account: Searchable dropdown
- Period: Date range
- Columns: Date, Doc Type, Doc No, Narration, Debit, Credit, Balance
- Running balance display
- Filters: Posted only / Include drafts
- Export: Excel / PDF
- Print: A4 format

**Day Book / Journal Register:**
- All vouchers by date
- Columns: Date, Doc Type, Doc No, Narration, Total Dr, Total Cr, Status, Created By
- Filters: Date range, Doc type, Outlet, Status
- Export: Excel / PDF

---

### 6.2 AR / AP Reports

**Customer Aging:**
- Layout: Table
- Columns: Customer, Total Outstanding, 0-30, 31-60, 61-90, 90+
- Sort: By outstanding amount desc
- Filters: Customer group, As at date
- Actions: View customer statement, Send reminder
- Export: Excel / PDF

**Customer Statement:**
- Customer: Selector
- Period: Date range
- Layout: Ledger style
- Columns: Date, Doc Type, Doc No, Description, Debit, Credit, Balance
- Opening balance + Closing balance
- Print: A4 / Email PDF / WhatsApp

**Vendor Aging:**
- Same as customer aging
- Filters: Vendor category
- Actions: View vendor statement, Create payment

**Outstanding Invoices:**
- Columns: Invoice No, Date, Customer, Due Date, Amount, Outstanding, Days Overdue, Status
- Filters: Overdue only, Due this week, Customer
- Actions: Create receipt, View invoice
- Export: Excel / PDF

**Outstanding Bills (Payables):**
- Same as outstanding invoices
- For vendor bills
- Actions: Create payment, View bill

**Receipt Register:**
- All receipts by date
- Columns: Receipt No, Date, Customer, Mode, Amount, Allocated, Unallocated, Status
- Filters: Date range, Mode, Outlet
- Export: Excel / PDF

**Payment Register:**
- All payments by date
- Columns: Payment No, Date, Payee, Mode, Amount, Status
- Filters: Date range, Mode, Payee type
- Export: Excel / PDF

---

### 6.3 Tax (VAT) Reports

**VAT Summary:**
- Period: Monthly
- Layout:
  ```
  OUTPUT VAT (Sales)
    Standard Rated Sales (5%): AED 100,000
    VAT Amount: AED 5,000
    Zero Rated Sales: AED 20,000
    Exempt Sales: AED 0
  Total Output VAT: AED 5,000
  
  INPUT VAT (Purchases)
    Standard Rated Purchases (5%): AED 40,000
    VAT Amount: AED 2,000
    Zero Rated Purchases: AED 5,000
  Total Input VAT: AED 2,000
  
  Net VAT Payable: AED 3,000
  ```
- Filters: Date range, Outlet
- Export: Excel / PDF

**VAT Register (Sales):**
- All sales transactions with VAT
- Columns: Date, Doc Type, Doc No, Customer, TRN, Taxable Amount, Tax Rate, VAT Amount, Total
- Filters: Date range, Tax rate
- Export: Excel / PDF (UAE VAT format)

**VAT Register (Purchases):**
- All purchase transactions with VAT
- Columns: Date, Doc Type, Doc No, Vendor, TRN, Taxable Amount, Tax Rate, VAT Amount, Total
- Filters: Date range, Tax rate
- Export: Excel / PDF

**VAT Return Prep Pack:**
- One-click export package:
  - VAT Summary Report (PDF)
  - VAT Sales Register (Excel)
  - VAT Purchase Register (Excel)
  - Supporting documents (Invoice PDFs in ZIP)
- Date range selector
- Email to accountant
- Save for FTA submission

---

### 6.4 Operational Finance (F&B Specific)

**Outlet-wise P&L:**
- Compare multiple outlets side-by-side
- Show: Revenue, COGS, Gross Profit, Operating Expenses, Net Profit
- Drill-down: Click outlet → Detailed P&L
- Period: MTD / QTD / YTD
- Chart: Bar chart comparison

**Category-wise Revenue:**
- Linked from BillPro item categories
- Breakdown: Food / Beverage / Catering / Other
- Sub-categories: Appetizers / Mains / Desserts / etc.
- Filters: Date range, Outlet
- Chart: Pie chart + Table

**Food Cost / COGS Summary:**
- Integrated with StockIQ
- Show: Opening Stock + Purchases - Closing Stock = COGS
- By category: Food / Beverage
- Food Cost %: (COGS / Revenue) * 100
- Target vs Actual comparison
- Alerts: If Food Cost % > Target

**Wastage Expense Report:**
- From StockIQ wastage entries
- Columns: Date, Item, Qty, Value, Reason, Outlet
- Total wastage value
- Wastage %: (Wastage / Purchases) * 100
- Filters: Date range, Item, Outlet
- Export: Excel / PDF

---

## 7. INTEGRATION LAYER

### 7.1 Auto-posting from BillPro / ServePOS

**Invoice Posting:**
```
Dr: Cash / Card / Bank / Accounts Receivable
Dr: VAT (Input) - if reverse charge
Cr: Food Sales
Cr: Beverage Sales
Cr: VAT (Output)
```

**Return/Credit Note Posting:**
```
Dr: Sales Returns & Allowances
Dr: VAT Payable (Reversal)
Cr: Accounts Receivable / Cash
```

**Receipt Posting:**
```
Dr: Cash / Bank / Card
Cr: Accounts Receivable
```

**Settlement Posting (Card/Gateway):**
```
Dr: Card Clearing Account
Cr: Card Sales (daily settlement)

Dr: Bank Account
Cr: Card Clearing Account (when settled)
```

---

### 7.2 Posting Console

**Layout: Table View**

**Posting Queue:**
- Columns: Date, Source, Doc Type, Doc No, Amount, Status, Error, Actions
- Status: Pending / Posted / Failed
- Filter: By source (ServePOS/BillPro/StockIQ), By status, By outlet

**Posting Rules:**
- Rule-based account mapping per outlet
- Example:
  - Main Branch POS Sales → Account 4100-MB
  - Branch 2 POS Sales → Account 4100-B2

**Error Handling:**
- Error types:
  - Missing account mapping
  - Missing tax code
  - Missing customer ledger
  - Missing cost center
- Error display: Clear message + suggested fix
- Retry button after fix

**Batch Operations:**
- Select multiple → Post all
- Select failed → Retry all
- Export error log

---

### 7.3 Mapping Manager

**Account Mapping:**
- Outlet → Revenue Account
- Outlet → Cash Account
- Outlet → Card Clearing Account
- Outlet → VAT Account
- Category → COGS Account

**Cost Center Mapping:**
- Outlet → Cost Center
- Department → Cost Center

**Tax Code Mapping:**
- Item Category → Default Tax Code
- Customer Type → Default Tax Code

---

## 8. GOVERNANCE, SECURITY & AUDIT

### 8.1 Role-Based Permissions

**Roles:**
- **Cashier:** View only, cannot access finance
- **Outlet Manager:** View own outlet reports, create receipts
- **Finance User:** Full access to vouchers, reconciliation, reports
- **Finance Manager:** Approval authority, period close, full access
- **Admin:** System configuration, user management

**Permission Matrix:**
```
                  Cashier  Outlet Mgr  Finance User  Finance Mgr  Admin
Dashboard           ✓         ✓           ✓             ✓          ✓
COA View            ✗         ✗           ✓             ✓          ✓
COA Edit            ✗         ✗           ✗             ✓          ✓
Journal Entry       ✗         ✗           ✓             ✓          ✓
JV Approval         ✗         ✗           ✗             ✓          ✓
Receipt Create      ✗         ✓           ✓             ✓          ✓
Payment Create      ✗         ✗           ✓             ✓          ✓
BRS                 ✗         ✗           ✓             ✓          ✓
Reports             ✗         ✓ (own)     ✓             ✓          ✓
Period Close        ✗         ✗           ✗             ✓          ✓
Data Export         ✗         ✗           ✗             ✓          ✓
```

---

### 8.2 Maker-Checker Approvals

**Approval Triggers:**
- Journal Voucher > AED 10,000
- Backdated posting > 7 days
- Cancellation of posted voucher
- Write-off entry
- Cheque reprint

**Approval Workflow:**
1. Maker creates entry → Status: Pending Approval
2. Notification sent to Finance Manager
3. Manager reviews:
   - View entry details
   - View attachments
   - See posting preview
4. Manager action:
   - Approve: Entry status → Approved (locked)
   - Reject: Entry status → Rejected (with reason)
   - Request changes: Entry returned to maker

**Approval Dashboard:**
- Pending approvals count (badge)
- List: Date, Type, Doc No, Amount, Created By, Actions
- Filter: By type, By age
- Bulk approve (if all verified)

---

### 8.3 Audit Log

**What is Logged:**
- Voucher creation / edit / post / cancel
- Approval / rejection
- Account mapping changes
- Period close / reopen
- Cheque print / reprint
- BRS reconciliation
- Report export
- Data export

**Audit Log Fields:**
- Timestamp
- User
- Action (Created / Edited / Deleted / Approved / Rejected)
- Module (JV / Receipt / Payment / BRS)
- Doc Type / Doc No
- Before / After values (for edits)
- Reason (for cancellations/reprints)
- IP Address
- Attachment (if added)

**Audit Log View:**
- Filters: Date range, User, Module, Action
- Search: Doc No
- Export: Excel / PDF
- Retention: 7 years (regulatory compliance)

---

### 8.4 Numbering Series

**Per Document Type:**
- Journal Voucher: JV-[Outlet]-[YYYY]-[####]
  - Example: JV-MB-2025-0001
- Receipt: RCP-[Outlet]-[YYYY]-[####]
- Payment: PAY-[Outlet]-[YYYY]-[####]
- Contra: CNT-[Outlet]-[YYYY]-[####]

**Configuration:**
- Prefix: JV / RCP / PAY / CNT
- Separator: - / / (none)
- Outlet code: Yes / No
- Year format: YYYY / YY
- Starting number: 0001
- Reset: Yearly / Never

**Controls:**
- No gaps allowed (continuous numbering)
- Manual entry: Allowed with approval
- Duplicate check: Automatic

---

## 9. OPTIONAL "PRO" FEATURES

### 9.1 Budgeting

**Budget Setup:**
- Budget Year: FY-2024-25
- Budget Type: Annual / Quarterly / Monthly
- Granularity: Account / Cost Center / Department

**Budget Entry:**
- Account: Select
- Cost Center: Select
- Period: Jan-2025
- Budgeted Amount: AED 50,000
- Notes: Optional

**Budget vs Actual Report:**
- Columns: Account, Budget, Actual, Variance, Variance %
- Color coding: Green (under budget), Red (over budget)
- Filters: Period, Cost center
- Chart: Bar chart comparison

**Budget Alerts:**
- Alert when expense > 80% of budget
- Alert when expense > 100% of budget
- Weekly summary email to managers

---

### 9.2 Cost Center Allocations

**Allocation Rules:**
- Rent: Split by outlet area (sq ft)
- Utilities: Split by outlet revenue %
- Admin salaries: Split equally across outlets
- Marketing: Split by outlet revenue %

**Allocation Entry:**
- Source Account: Rent Expense (total)
- Allocation Method: By area / By revenue / Equal / Custom
- Target Cost Centers: Main Branch (60%), Branch 2 (40%)
- Period: Jan-2025
- Post allocation (creates JV entries)

**Allocation Report:**
- Show: Original expense + Allocated amounts by cost center
- Verify: Total allocated = Original expense
- Export: Excel / PDF

---

### 9.3 Depreciation Scheduler

**Asset Register:**
- Asset Code, Name, Category
- Purchase Date, Purchase Cost
- Useful Life (years)
- Depreciation Method: Straight Line / Reducing Balance
- Accumulated Depreciation
- Net Book Value

**Depreciation Schedule:**
- Generate: Monthly / Quarterly / Yearly
- Auto-create JV entries:
  ```
  Dr: Depreciation Expense
  Cr: Accumulated Depreciation
  ```
- Review & post batch

**Depreciation Report:**
- Asset-wise depreciation
- Category-wise depreciation
- Period depreciation
- Accumulated depreciation

---

### 9.4 Multi-Currency

**Currency Setup:**
- Base Currency: AED
- Foreign Currencies: USD, EUR, GBP, SAR, etc.
- Exchange Rates: Daily / Weekly manual entry
- Auto-fetch rates (optional API integration)

**Multi-Currency Transactions:**
- Invoice in USD, auto-convert to AED
- Payment in EUR, auto-convert to AED
- Exchange gain/loss posting:
  ```
  Dr/Cr: Exchange Gain/Loss
  Cr/Dr: AR / AP adjustment
  ```

**Multi-Currency Reports:**
- Show: Original currency + Base currency
- Unrealized gain/loss report
- Realized gain/loss report

---

### 9.5 Bank Feeds / Settlement Automation

**Bank Feed Integration:**
- Connect to UAE banks (Emirates NBD, ADCB, etc.)
- Auto-fetch daily statement
- Auto-match with book entries
- Daily BRS automation

**Gateway Settlement Automation:**
- Connect to payment gateways (Stripe, PayTabs, Telr, Network, etc.)
- Auto-fetch settlement files
- Auto-match with card sales
- Auto-post settlement entries

---

## 10. UI/UX SPECIFICATIONS

### 10.1 General Design Principles

**Color Usage:**
- Primary Navy (#0B1220): Headers, navigation, primary text
- Saffron (#F59E0B): CTAs, highlights, key metrics
- White background: All content areas
- Black text: Body text, labels
- Subtle grays: Borders, dividers, secondary text

**Typography:**
- Headers: Bold, 18-24px
- Body: Regular, 14px
- Small text: 12px
- Monospace: Account codes, amounts

**Tables:**
- Zebra striping (alternate row colors)
- Hover effect: Light gray background
- Click row: Open detail drawer
- Sticky headers
- Footer totals: Bold, with top border

**Forms:**
- Clean, spacious layout
- Labels above inputs
- Required fields: Red asterisk
- Validation: Inline error messages (red)
- Success: Green checkmark
- Disabled fields: Gray background

**Buttons:**
- Primary CTA: Saffron (#F59E0B), white text
- Secondary: White background, gray border
- Danger: Red background, white text
- Icon buttons: Gray hover background

**Status Badges:**
- Draft: Gray
- Posted: Green
- Approved: Blue
- Rejected: Red
- Pending: Yellow

**Modals/Drawers:**
- Overlay: Semi-transparent black
- Modal: White, rounded corners, shadow
- Drawer: Slide from right, 480-720px width
- Close: X icon top-right

---

### 10.2 Responsive Behavior

**Desktop (1920px+):**
- Full 12-column grid
- Side navigation visible
- Right panel drawers
- Large tables with all columns

**Tablet (768-1919px):**
- Full 12-column grid
- Collapsible side navigation
- Drawers full-height
- Tables with horizontal scroll

**Mobile (< 768px):**
- Single column
- Card-based layouts
- Bottom sheet modals
- Simplified tables (key columns only)
- Swipe actions

---

## 11. TECHNICAL CONSIDERATIONS

### 11.1 Data Structure (Key Tables)

**Accounts:**
- account_id, code, name, group_id, type, sub_ledger_type, balance, opening_balance, status

**Vouchers:**
- voucher_id, type, doc_no, date, narration, reference, total_dr, total_cr, status, created_by, approved_by

**Voucher_Lines:**
- line_id, voucher_id, account_id, narration, debit, credit, cost_center_id

**Ledgers:**
- ledger_id, ledger_type, code, name, credit_limit, credit_terms, opening_balance, status

**Reconciliation:**
- recon_id, bank_account_id, statement_date, opening_balance, closing_balance, status, reconciled_by

**Recon_Entries:**
- entry_id, recon_id, bank_line_id, book_line_id, match_type, matched_by

**Cheques:**
- cheque_id, cheque_no, date, payee, amount, bank_account_id, status, voucher_id

**Audit_Log:**
- log_id, timestamp, user_id, module, action, doc_type, doc_id, before_value, after_value, reason, ip_address

---

### 11.2 Integration Endpoints

**From BillPro/ServePOS:**
- POST /ledgerone/api/posting-queue
  - Creates pending accounting entry
  - Payload: transaction details, mapping rules

**To BillPro:**
- GET /billpro/api/customer-balance/{customer_id}
  - Returns: outstanding balance, credit limit, credit block status

**From StockIQ:**
- POST /ledgerone/api/stock-posting
  - COGS entries from stock movement

**To Reporting:**
- GET /ledgerone/api/trial-balance
- GET /ledgerone/api/pl-statement
- GET /ledgerone/api/balance-sheet

---

## 12. IMPLEMENTATION PHASES

**Phase 1: Foundation (Month 1-2)**
- COA setup
- Masters (Customer/Vendor/Bank ledgers)
- Basic vouchers (JV/Receipt/Payment/Contra)
- General Ledger
- Trial Balance

**Phase 2: Core Accounting (Month 3-4)**
- Bank Reconciliation
- Cheque Management
- Period Close
- P&L, Balance Sheet
- AR/AP Aging reports

**Phase 3: Integration (Month 5-6)**
- BillPro integration
- ServePOS integration
- Auto-posting engine
- Posting console
- Mapping manager

**Phase 4: Advanced Features (Month 7-8)**
- Cheque printing
- VAT reports
- Budget module
- Cost allocations
- Audit enhancements

**Phase 5: Pro Features (Month 9-12)**
- Depreciation
- Multi-currency
- Bank feeds
- Settlement automation
- Advanced analytics

---

## 13. SUCCESS METRICS

**Operational:**
- Bank reconciliation time: < 30 minutes per account
- Month-end close time: < 2 days
- Auto-posting success rate: > 95%
- Voucher approval time: < 24 hours

**Compliance:**
- Zero manual journal errors
- 100% audit trail coverage
- VAT reports ready in < 15 minutes
- All statutory reports available on-demand

**User Adoption:**
- Finance team trained: 100%
- Daily active users: All finance staff
- User satisfaction: > 4.5/5
- Support tickets: < 5 per week

---

## END OF SCOPE DOCUMENT

**Version:** 1.0  
**Date:** January 2025  
**Status:** Professional ERP-Grade Specification  
**Next Steps:** UI mockups, database design, API specifications
