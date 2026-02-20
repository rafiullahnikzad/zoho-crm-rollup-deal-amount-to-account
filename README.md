# 💰 zoho-crm-rollup-deal-amount-to-account

> **Zoho CRM Deluge Script** — Automatically roll up total Closed Won deal amounts to the parent Account record.

![Zoho CRM](https://img.shields.io/badge/Zoho%20CRM-Custom%20Function-4f46e5?style=flat-square)
![Trigger](https://img.shields.io/badge/Trigger-On%20Edit%20(Deal%20Closed%20Won)-059669?style=flat-square)

---

## ❓ Problem This Solves

One of the **most requested features** in the Zoho CRM community:

> *"How do I see the total revenue from a customer without running a report every time?"*

By default, Zoho CRM does not auto-sum deal amounts onto the Account. Sales managers and account managers have to pull reports manually to see lifetime value per customer.

---

## ✅ What This Script Does

When a Deal is marked **Closed Won**, this script:
1. Finds the **parent Account** linked to the deal
2. Searches **all Closed Won deals** for that Account
3. **Sums the amounts** of all won deals
4. Writes the total into a **"Total Revenue"** custom field on the Account

Now your Account page shows customer lifetime revenue — instantly.

---

## ⚙️ Setup Instructions

### Step 1 — Create a Custom Field on Accounts
1. Go to **Setup → Customization → Modules → Accounts → Fields**
2. Click **+ New Field** → Type: **Currency**
3. Field Label: `Total Revenue` | API Name: `Total_Revenue__c`
4. Save

### Step 2 — Create the Custom Function
1. Go to **Setup → Automation → Actions → Functions**
2. Name: `Rollup_Deal_Amount_To_Account`
3. Module: **Deals**
4. Paste the code, argument: `deal_id` → `Deals.ID`

### Step 3 — Workflow Rule
1. Module: **Deals** | Trigger: **A record is Edited**
2. Condition: `Stage equals Closed Won`
3. Instant Action → Custom Function

---

## 📊 Result on Account Page

```
Account: TechCorp Ltd.
├── Deal 1: Cloud License    $48,000  ✅ Closed Won
├── Deal 2: Support Contract $22,000  ✅ Closed Won
└── Deal 3: Training Package $8,500   ✅ Closed Won
                             ─────────────────────
Total Revenue (auto-updated): $78,500
```

---

## 👨‍💻 Author
**Rafiullah Nikzad** | Senior Zoho Developer @ CloudZ Technologies
🌐 [rafiullahnikzad.netlify.app](https://rafiullahnikzad.netlify.app)
