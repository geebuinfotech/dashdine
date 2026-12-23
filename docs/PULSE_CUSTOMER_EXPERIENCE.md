# DashDine Pulse - Customer Experience

## Overview

DashDine Pulse provides a **mobile-first PWA feedback experience** that works seamlessly across three customer channels:

1. **Dine-In QR** - Table-based feedback during or after dining
2. **OrderBridge Delivery** - Post-delivery feedback via SMS/WhatsApp/email
3. **DashDine Online** - Embedded feedback after online orders

All three channels use the **same Pulse Web App** with channel-aware logic, branding, and question flow.

---

## 🎨 Design System

### Brand Token
- **Primary CTA Color**: Pink `#FB7185`
- **Primary CTA Hover**: `#F43F5E`

### UI Style
- **Background**: White
- **Text**: Black (primary), Gray 600 (secondary)
- **Borders**: Gray 200/300
- **Max Width**: 420px (mobile-first, centered)
- **Padding**: 16px
- **Card Radius**: 16px
- **Button Height**: 44px (touch-friendly)

---

## 🔗 Entry Points (3 Channels)

### A) Dine-In QR (Table QR)

**URL Pattern:**
```
pulse.dashdine.app/r/<outletId>/<tableId>/<sessionId>
```

**Example:**
```
pulse.dashdine.app/r/outlet-main/12/session-abc123
```

**Auto-detected Context:**
- Outlet ID and name
- Table number
- Visit time
- Bill status (closed or active)
- Staff information (if available)

**Behavior:**
- If bill NOT closed → "In-dining feedback" mode
- If bill closed → "Post-bill feedback" mode
- Asks about: service, ambience, cleanliness, staff performance

---

### B) OrderBridge Delivery

**URL Pattern:**
```
pulse.dashdine.app/d/<orderId>/<token>
```

**Example:**
```
pulse.dashdine.app/d/ORD-45678/token-xyz
```

**Sent via:**
- SMS link
- WhatsApp message
- Email
- In-app button (Talabat, Zomato, etc.)

**Auto-detected Context:**
- Brand/outlet
- Order details
- Delivery partner
- Items summary
- Delivery time

**Asks about:**
- Delivery time
- Packaging quality
- Order accuracy
- Food temperature
- Missing items (toggle)
- Delivery partner performance

---

### C) DashDine Online Ordering

**URL Pattern:**
```
Embedded in web/app after order completion
```

**Trigger:**
- Single-tap "Rate your order" button
- Shown after order status = "Delivered" or "Completed"

**Auto-detected Context:**
- Order ID
- Pickup or delivery
- Items ordered

**Asks about:**
- Ordering experience
- Payment flow
- Pickup/delivery time
- Food quality

---

## 📱 Customer Screen Flow

### Screen 1: Welcome / Context

**Header:**
- Outlet/brand logo (or gradient placeholder)
- Thank you message (channel-specific):
  - Dine-In: "Thanks for dining with us!"
  - Delivery: "Thanks for your order!"
  - Online: "Thanks for your order!"

**Context Chips:**
- Dine-In: `Outlet name`, `Table 12`, `2:30 PM`
- Delivery: `ORD-45678`, `via Talabat`, `Delivered 2:45 PM`
- Online: `ORD-67890`, `Pickup/Delivery`

**Primary Question:**
"How was your experience today?"

**Rating Control (Toggle):**
- **5-Star Rating** (default)
- **NPS 0-10** (optional)

**CTA:**
- `Next` (Pink button, disabled until rating selected)

---

### Screen 2: What went well / What went wrong

**Conditional Based on Rating:**

#### Low Rating (≤2 stars or NPS ≤6)
**Question:** "What should we improve?"

**Reason Chips (Multi-select):**
- Dine-In: `Food quality`, `Service`, `Waiting time`, `Cleanliness`, `Pricing`, `Ambience`
- Delivery: `Delivery delay`, `Food quality`, `Packaging damaged`, `Missing item`, `Temperature`, `Wrong order`
- Online: `Website issue`, `Payment problem`, `Food quality`, `Waiting time`, `Wrong order`

**Comment Box:**
- Placeholder: "Please describe what happened..."
- Required for low ratings

**Photo Upload:**
- Optional for complaints
- "Take or upload photo" button
- Shows preview with X to remove

#### High Rating (≥4 stars or NPS ≥9)
**Question:** "What did you love?"

**Reason Chips:**
- Dine-In: `Taste`, `Speed`, `Staff friendliness`, `Ambience`, `Value`, `Cleanliness`
- Delivery: `Quick delivery`, `Great packaging`, `Taste`, `Accuracy`, `Value`, `Temperature`
- Online: `Easy ordering`, `Taste`, `Speed`, `Value`, `Packaging`

**Comment Box:**
- Optional
- Placeholder: "Share your experience..."

**CTA:**
- `Continue` (Pink)

---

### Screen 3: Staff / Service (Conditional)

**Shown When:**
- Dine-In QR mode, OR
- Staff name captured in POS

**Staff Card:**
- Avatar (or icon)
- "Served by Ahmed"
- "Your waiter today"

**Service Metrics (1-5 sliders):**
1. **Service Speed**
2. **Friendliness**
3. **Cleanliness**
4. **Food Temperature** (optional)

**CTA:**
- `Next` (Pink)

---

### Screen 4: Item Feedback (Optional)

**Question:**
"Any item feedback?" (optional)

**Shows:**
- Top 3-6 ordered items as cards

**Each Item Card:**
- Item name + quantity
- 👍 / 👎 buttons
- Optional quick note input
  - Placeholder: "e.g., too spicy, perfect, cold"

**CTA:**
- `Next` (Pink)

---

### Screen 5: Contact + Consent

**Conditional Display:**

#### For Low Ratings (Complaints)
**Toggle: "Please contact me"**
- When ON:
  - Phone/WhatsApp input (prefilled if known)
  - Best time to contact chips: `Morning`, `Afternoon`, `Evening`, `Anytime`
  - Consent checkbox: "I agree to be contacted about this feedback"

#### For All Ratings
**Marketing Consent (Separate):**
- Checkbox: "Send me offers & updates"
- Opt-in only
- Note: "You can unsubscribe anytime"

**CTA:**
- `Submit Feedback` (Pink, with checkmark icon)

---

### Screen 6: Thank You + Voucher

**Success Icon:**
- Large checkmark in pink circle

**Thank You Message:**
"Thank you! Your feedback helps us improve."

**Conditional Content:**

#### For Low Ratings + Contact Requested
**Alert Box (Amber):**
"A manager will contact you within 24 hours to address your concerns."

**Voucher Card (if compensation approved):**
- Gradient background (Pink to Red)
- Gift icon
- "Sorry for the inconvenience!"
- Voucher code: `SORRY20`
- "20% off on your next order • Valid till Dec 31"
- `Add to Wallet` button

**Action Buttons (Channel-specific):**
- Dine-In: `Back to Menu`
- Delivery: `Track Order`
- Online: `Reorder Favorites`
- All: `Close` (secondary button)

**Footer:**
- "Powered by DashDine Pulse" (small text)

---

## 🧩 Channel-Specific Differences

| Feature | Dine-In QR | Delivery | Online |
|---------|-----------|----------|--------|
| **Context** | Table + outlet | Order ID + partner | Order ID |
| **Staff Rating** | ✅ Yes | ❌ No | ❌ No |
| **Asks About** | Service, ambience, cleanliness | Delivery time, packaging, accuracy | Ordering UX, payment, timing |
| **Photo Upload** | Optional | Highly relevant (damaged packaging) | Optional |
| **Special Features** | "Call manager now" (optional) | "Missing item" toggle | "Reorder favorite" link |
| **Anonymous Option** | ✅ Available | ❌ No (order linked) | ❌ No (order linked) |

---

## 📊 Data Captured (Backend Integration)

### Core Fields
```javascript
{
  // Context
  channel: 'DINEIN_QR' | 'DELIVERY' | 'ONLINE',
  outletId: string,
  tableId?: string,
  sessionId?: string,
  orderId?: string,
  deliveryPartner?: string,
  
  // Rating
  ratingType: 'stars' | 'nps',
  rating: number,
  reasonTags: string[],
  comment: string,
  photoUrl?: string,
  
  // Service (Dine-in)
  staffId?: string,
  serviceSpeed?: number,
  friendliness?: number,
  cleanliness?: number,
  foodTemperature?: number,
  
  // Items
  itemFeedback: [
    {
      itemId: string,
      thumbs: 'up' | 'down',
      note?: string
    }
  ],
  
  // Contact
  requestContact: boolean,
  contactPhone?: string,
  contactTime?: string,
  marketingConsent: boolean,
  
  // Meta
  timestamp: string,
  device: string,
  language: string
}
```

---

## 🔌 ERP Integration Points

### 1. **Pulse Insights Dashboard**
- Real-time NPS/CSAT scoring
- Trend analysis by channel
- Heatmaps by outlet/time/staff

### 2. **DineConnect (CRM)**
- Customer profile enrichment
- Sentiment tagging
- Preference tracking

### 3. **Service Recovery Workflow**
- Auto-create tickets for low ratings
- SLA tracking
- Manager escalation
- Compensation voucher issuance

### 4. **InsightX Analytics**
- Correlations:
  - Slow kitchen → Low ratings
  - Staff performance → Service scores
  - Item feedback → Menu optimization

### 5. **StaffSuite (HR)**
- Staff performance scores
- Tip correlation (if applicable)
- Training needs identification

---

## 🚀 Testing the Customer Experience

### From Admin Console

1. Open **DashDine Pulse** module
2. Click **"Test Customer Experience"** button (top-right)
3. Choose channel:
   - Dine-In QR
   - Delivery Feedback
   - Online Ordering
4. Walk through complete flow
5. Click **"Exit Demo"** to return

### Standalone URLs (Production)

```bash
# Dine-In QR
https://pulse.dashdine.app/r/outlet-main/12/session-abc123

# Delivery
https://pulse.dashdine.app/d/ORD-45678/token-xyz

# Online (embedded)
# Shown inside DashDine Online app after order completion
```

---

## 🎯 Key Features

### ✅ Multi-step Progressive Flow
- Reduces abandonment
- Mobile-optimized (max 420px width)
- Clear progress indicator

### ✅ Flexible Rating Systems
- 5-star OR NPS 0-10
- Business can choose per survey template

### ✅ Service Recovery
- Auto-detects low ratings
- Creates tickets with SLA
- Manager alert system
- Voucher compensation (auto or manual)

### ✅ Photo Evidence
- Upload issues (damaged packaging, wrong items)
- Stored with feedback
- Shown in admin inbox

### ✅ Item-Level Feedback
- Thumbs up/down per item
- Quick notes ("too spicy", "perfect")
- Feeds into MenuCraft optimization

### ✅ GDPR Compliant
- Explicit contact consent
- Separate marketing opt-in
- Easy unsubscribe

### ✅ Channel-Aware Logic
- Different questions per channel
- Context chips auto-populated
- Branding consistency

---

## 🛠️ Technical Implementation

### Component Structure
```
/src/app/components/pulse/
├── PulseCustomerApp.tsx        # Main customer app (multi-step flow)
├── PulseCustomerDemo.tsx       # Demo launcher (3 channel cards)
└── PulseCustomerStandalone.tsx # Standalone entry (URL parsing)
```

### State Management
- React `useState` for multi-step flow
- Session data loaded from URL params or API
- Feedback data accumulated across screens

### Styling
- Tailwind CSS v4
- Mobile-first (max-w-[420px])
- Pink #FB7185 brand token
- Touch-friendly buttons (44px height)

### Future Enhancements
- PWA manifest (installable)
- Offline support
- Multi-language (i18n)
- Dark mode toggle
- Accessibility (WCAG 2.1 AA)

---

## 📞 Support & Documentation

For backend integration, API endpoints, and deployment:
- Contact: dev@dashdine.app
- Docs: https://docs.dashdine.app/pulse
- GitHub: https://github.com/dashdine/pulse-customer

---

**Built with ❤️ by the DashDine team**
