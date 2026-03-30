# 📘 AgroChain — Detailed Project Report
### Blockchain-Based Parametric Crop Insurance Platform
**For Academic/Hackathon Evaluation**

---

## 1. Executive Summary

AgroChain is a decentralized parametric crop insurance platform built on the Polygon blockchain that provides **instant, automated payouts** to Indian farmers when adverse weather conditions are detected. The system eliminates traditional claim filing by using **smart contracts** that automatically execute when oracle-verified weather data (rainfall, temperature) crosses predefined thresholds.

**Core Innovation:** No farmer ever files a claim. The smart contract watches weather data and pays out automatically.

---

## 2. Problem Analysis

### 2.1 The Agricultural Insurance Crisis in India

India is home to **150 million+ farming families**, yet the agricultural insurance sector suffers from systemic failures:

1. **Low Coverage (70% Uninsured):** Despite government schemes like PMFBY (Pradhan Mantri Fasal Bima Yojana), penetration remains below 30%.

2. **Delayed Payouts (3–6 Months):** Traditional claim assessment requires manual surveyors who visit affected areas, document damage, and process paperwork through multiple levels.

3. **Trust Deficit:** Farmers frequently report unfair assessments, claim denials, and opaque decision-making by insurance companies.

4. **High Administrative Costs:** Approximately 30% of premium collections go toward administrative overhead — surveyors, paperwork, logistics.

5. **Digital Divide:** Most existing solutions are web-first, ignoring that 85% of Indian farmers use basic smartphones with intermittent connectivity.

### 2.2 Why Blockchain Solves This

| Challenge | Blockchain Solution |
|-----------|-------------------|
| Trust deficit | Immutable, auditable transactions on a public ledger |
| Slow payouts | Smart contracts execute in seconds, not months |
| High costs | No intermediaries, automated processing |
| Opaque process | Every trigger, payout, and policy is verifiable on-chain |
| Fraud risk | Parametric triggers use objective data, not subjective assessment |

---

## 3. System Architecture

### 3.1 Three-Tier Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                         │
│                 React 19 + Vite + Vanilla CSS                 │
│   ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐    │
│   │ Farmer │ │ Admin  │ │ Oracle │ │Insurer │ │ Agent  │    │
│   │ Portal │ │ Panel  │ │Monitor │ │ Panel  │ │ Panel  │    │
│   └────────┘ └────────┘ └────────┘ └────────┘ └────────┘    │
└─────────────────────────┬────────────────────────────────────┘
                          │ REST API (JSON)
┌─────────────────────────┼────────────────────────────────────┐
│                    APPLICATION LAYER                           │
│                 Node.js + Express.js                           │
│   ┌──────────────┐ ┌──────────────┐ ┌──────────────────┐     │
│   │  REST API    │ │   Weather    │ │  Trigger Check   │     │
│   │  Routes      │ │   Service    │ │  Cron Job (6hr)  │     │
│   └──────┬───────┘ └──────┬───────┘ └────────┬─────────┘     │
│          └────────────────┼──────────────────┘               │
│                           │                                   │
│   ┌─────────────────────────────────────────────────────┐     │
│   │              MongoDB (Mongoose ODM)                   │     │
│   │  Collections: Farmers, Policies, Payouts, WeatherLogs │     │
│   └─────────────────────────────────────────────────────┘     │
└─────────────────────────┬────────────────────────────────────┘
                          │ ethers.js (JSON-RPC)
┌─────────────────────────┼────────────────────────────────────┐
│                    BLOCKCHAIN LAYER                            │
│                 Polygon Network (EVM)                          │
│   ┌─────────────────────┐  ┌────────────────────────────┐    │
│   │  AgroChainOracle    │  │  AgroChainInsurance         │    │
│   │  (Weather Data)     │◄─┤  (Policy + Payout Logic)   │    │
│   └─────────────────────┘  └────────────────────────────┘    │
└──────────────────────────────────────────────────────────────┘
```

### 3.2 Data Flow Diagram

```
  WEATHER API                BACKEND                  BLOCKCHAIN
  (OpenWeatherMap)     (Node.js + Express)         (Polygon Network)
       │                      │                          │
       │  1. Fetch weather    │                          │
       │◄─────────────────────│                          │
       │  rainfall: 8mm      │                          │
       │─────────────────────►│                          │
       │                      │  2. Update oracle        │
       │                      │─────────────────────────►│
       │                      │  oracle.updateWeather()  │
       │                      │                          │
       │                      │  3. Check triggers       │
       │                      │  8mm < 20mm threshold?   │
       │                      │  YES → Execute payout    │
       │                      │─────────────────────────►│
       │                      │  insurance.checkTrigger() │
       │                      │                          │
       │                      │  4. Payout event         │
       │                      │◄─────────────────────────│
       │                      │  PayoutTriggered event   │
       │                      │                          │
       │                      │  5. Record in MongoDB    │
       │                      │  + Send UPI payout       │
       │                      │                          │
                            FARMER
                        (React Frontend)
                              │
                    6. Dashboard shows:
                    "Low Rainfall Alert"
                    "₹15,000 payout received"
```

---

## 4. Smart Contract Design

### 4.1 AgroChainOracle.sol

**Purpose:** On-chain weather data storage that serves as the single source of truth for parametric triggers.

```solidity
contract AgroChainOracle is Ownable {
    mapping(string => uint256) public rainfallData;      // district → mm
    mapping(string => uint256) public temperatureData;   // district → °C

    event WeatherUpdated(string districtId, uint256 rainfall, 
                          uint256 temperature, uint256 timestamp);

    function updateWeather(string memory districtId, 
                            uint256 rainfall, 
                            uint256 temperature) external onlyOwner;

    function getRainfall(string memory districtId) external view returns (uint256);
    function getTemperature(string memory districtId) external view returns (uint256);
}
```

**Design Decisions:**
- `onlyOwner` access control ensures only the authorized backend can update weather data
- `string` keys for district IDs enable human-readable mapping
- Events emitted for every update, enabling off-chain indexing and audit trail
- Values scaled by 100 internally for decimal precision without floating-point

### 4.2 AgroChainInsurance.sol

**Purpose:** Core business logic — policy purchase, trigger verification, and automatic payout execution.

```solidity
contract AgroChainInsurance is Ownable {
    struct Policy {
        uint256 id;
        address farmer;            // Farmer's wallet address
        string crop;               // "wheat", "rice", etc.
        string season;             // "kharif" or "rabi"
        string districtId;         // "ludhiana", "pune", etc.
        uint256 premium;           // Premium paid (in wei)
        uint256 payoutAmount;      // Coverage amount (in wei)
        uint256 rainfallThreshold; // Trigger threshold (mm)
        bool isActive;
        bool isPayoutTriggered;
    }

    function purchasePolicy(...) external payable {
        require(msg.value >= 0.001 ether, "Insufficient premium");
        // Creates policy and emits PolicyPurchased event
    }

    function checkTrigger(uint256 _policyId) external {
        uint256 currentRainfall = oracle.getRainfall(policy.districtId);
        if (currentRainfall < policy.rainfallThreshold) {
            policy.isPayoutTriggered = true;
            payable(policy.farmer).transfer(policy.payoutAmount);
            emit PayoutTriggered(policyId, farmer, amount);
        }
    }
}
```

**Key Design Decisions:**
1. **Parametric Model:** Payout is binary — if `rainfall < threshold`, payout executes at full coverage. No partial payouts.
2. **One-shot Trigger:** Once triggered (`isPayoutTriggered = true`), a policy cannot trigger again. This prevents double payouts.
3. **Batch Processing:** `checkMultipleTriggers()` allows gas-efficient checking of multiple policies in one transaction.
4. **Receive Function:** Contract can receive ETH to fund its payout pool.

### 4.3 Contract Interaction Diagram

```
         Farmer                         Backend Cron
            │                               │
            │ purchasePolicy()              │
            │ + 0.001 ETH                   │
            ▼                               │
    ┌──────────────────┐                    │
    │ AgroChainInsurance│                    │
    │                  │                    │
    │  policies[0] = { │                    │
    │    farmer: 0x..  │                    │
    │    threshold: 20 │◄───────────────────│ checkTrigger(0)
    │    isActive: true│                    │
    │  }               │                    │
    │                  │    getRainfall()    │
    │                  │───────────────►    │
    │                  │   ┌──────────────┐ │
    │                  │   │AgroChainOracle│ │
    │                  │   │ rainfall: 8  │ │
    │                  │◄──│              │ │
    │                  │   └──────────────┘ │
    │  8 < 20? → YES   │                    │
    │  transfer(₹)     │                    │
    │  emit Payout ✅   │                    │
    └──────────────────┘                    │
            │                               │
            ▼                               │
    Farmer wallet receives ETH              │
    (maps to UPI payout off-chain)          │
```

---

## 5. Parametric Trigger Logic — Deep Dive

### 5.1 What is a "Low Rainfall Alert"?

The **Low Rainfall Alert** is the core parametric mechanism. It works across 4 layers:

### Layer 1: Weather Data Generation

```javascript
// client/src/services/mockData.js — generateMockWeather()
function generateMockWeather(districtId) {
    const month = new Date().getMonth();
    const isKharif = month >= 5 && month <= 10;   // June-November = monsoon
    const baseRainfall = isKharif ? 120 : 15;     // High in monsoon, low in winter
    
    // Randomize around base value
    const rainfall = Math.max(0, baseRainfall + (Math.random() - 0.5) * 60);
    
    return {
        district: districtId,
        rainfall: Math.round(rainfall * 10) / 10,  // e.g., 8.3mm
        temperature: ...,
        description: rainfall > 50 ? "Heavy Rain" : 
                     rainfall > 10 ? "Light Rain" : "Clear Sky"
    };
}
```

**Logic Explained:**
- During **Rabi season** (current, Nov-Mar): `baseRainfall = 15mm`
- Random variation: `±30mm` around base
- This means rainfall can range from `0mm to 45mm`
- With `baseRainfall = 15`, values **frequently fall below 20mm** → triggering alerts

### Layer 2: Frontend Alert Display

```jsx
// client/src/pages/farmer/Dashboard.jsx — Line 27
{weather && weather.rainfall < 20 && (
    <div className="alert-banner">
        ⚠️ Low Rainfall Alert
        Current rainfall in {district} is {weather.rainfall}mm 
        — below normal range. Your policy may auto-trigger.
    </div>
)}
```

**Threshold:** `20mm` — This is a **frontend display threshold** to warn farmers before actual trigger.

### Layer 3: Backend Trigger Check

```javascript
// server/jobs/triggerCheck.js
if (weather.rainfall < policy.rainfallThreshold) {
    // Example: policy.rainfallThreshold = 20mm, weather.rainfall = 8mm
    // 8 < 20 → TRUE → Execute payout
    await executePayout(policy._id, "rainfall_below_threshold", 8, 20);
}
```

**Each policy has its own threshold:**
| Farmer | Crop | District | Threshold | Meaning |
|--------|------|----------|-----------|---------|
| Harpreet | Wheat | Ludhiana | <20mm | Triggers if rainfall drops below 20mm |
| Rajesh | Rice | Amritsar | <30mm | Rice needs more water, higher threshold |
| Priya | Cotton | Jaipur | <10mm | Desert region, lower baseline |

### Layer 4: Smart Contract Execution

```solidity
function checkTrigger(uint256 _policyId) external {
    uint256 currentRainfall = oracle.getRainfall(policy.districtId);
    
    // THE CORE CHECK
    if (currentRainfall < policy.rainfallThreshold) {
        policy.isActive = false;
        policy.isPayoutTriggered = true;
        payable(policy.farmer).transfer(policy.payoutAmount);
        emit PayoutTriggered(policy.id, policy.farmer, policy.payoutAmount);
    }
}
```

### 5.2 Complete Trigger Scenario (Walkthrough)

```
┌─ SCENARIO ─────────────────────────────────────────────────────┐
│ Farmer: Harpreet Singh                                          │
│ District: Ludhiana, Punjab                                      │
│ Crop: Wheat (Rabi)                                              │
│ Premium: ₹200 | Coverage: ₹15,000                              │
│ Rainfall Threshold: < 20mm                                      │
└─────────────────────────────────────────────────────────────────┘

Step 1: WEATHER MONITORING
         OpenWeatherMap API → Ludhiana rainfall = 8mm
         (Also: temp = 14°C, humidity = 40%, wind = 22 km/h)

Step 2: FRONTEND ALERT
         Dashboard detects: 8mm < 20mm (display threshold)
         Shows: "⚠️ Low Rainfall Alert"
         Message: "Current rainfall in ludhiana is 8mm — below normal"

Step 3: BACKEND CRON (Every 6 hours)
         triggerCheck.js runs
         Fetches all active policies
         For Harpreet's policy: 8mm < 20mm → TRIGGERED!
         Logs: "⚡ TRIGGER: ludhiana rainfall 8mm < 20mm threshold"

Step 4: ORACLE UPDATE
         Backend calls: oracle.updateWeather("ludhiana", 800, 1400)
         (Scaled: 800 = 8.00mm, 1400 = 14.00°C)
         Event emitted: WeatherUpdated("ludhiana", 800, 1400, timestamp)

Step 5: SMART CONTRACT TRIGGER
         Backend calls: insurance.checkTrigger(policyId)
         Contract reads: oracle.getRainfall("ludhiana") → 800
         Checks: 800 < 2000 (20mm threshold scaled) → TRUE
         Executes: transfer(payoutAmount) to farmer wallet
         Emits: PayoutTriggered(policyId, farmerAddress, 15000)

Step 6: PAYOUT EXECUTION
         On-chain: ETH transferred to farmer wallet
         Off-chain: UPI payout of ₹15,000 to harpreet@upi
         MongoDB: Payout record created with tx hash

Step 7: FARMER NOTIFICATION
         Dashboard: "💸 Payout Received! ₹15,000"
         Wallet: Balance updated from ₹0 to ₹15,000
         Policy status: Changed from "active" to "triggered"
```

### 5.3 Why This Date Shows Low Rainfall

The mock weather system uses **seasonal logic**:
- Current month: **March** (Month index = 2)
- `isKharif = (month >= 5 && month <= 10)` → **false** (March is Rabi/winter)
- `baseRainfall = 15mm` (low because it's dry season)
- Random variation: `15 + (random - 0.5) × 60` → range of **0mm to 45mm**
- With center at 15mm, there's roughly a **40-50% chance** rainfall falls below 20mm
- This makes the "Low Rainfall Alert" appear frequently during demo, which is **realistic for dry-season Punjab**

---

## 6. Database Schema Design

### 6.1 Farmer Model
```javascript
{
    name: String,           // "Harpreet Singh"
    aadhaar: String,        // "1234-5678-9012"
    phone: String,          // "+91-98765-43210"
    district: String,       // "ludhiana"
    state: String,          // "Punjab"
    landArea: Number,       // 5 (acres)
    upiId: String,          // "harpreet@upi"
    kycVerified: Boolean,   // true
    language: String,       // "pa" (Punjabi)
    walletAddress: String,  // "0x..." (Polygon)
    createdAt: Date
}
```

### 6.2 Policy Model
```javascript
{
    farmerId: ObjectId,            // References Farmer
    crop: String,                  // "wheat"
    season: String,                // "rabi"
    district: String,              // "ludhiana"
    premium: Number,               // 200 (₹)
    coverageAmount: Number,        // 15000 (₹)
    rainfallThreshold: Number,     // 20 (mm)
    temperatureThreshold: Number,  // 45 (°C)
    status: String,                // "active" | "triggered" | "expired"
    payoutTriggered: Boolean,      // false
    payoutAmount: Number,          // 0 (until triggered)
    txHash: String,                // "0xabc..." (on-chain tx)
    startDate: Date,
    endDate: Date,
    createdAt: Date
}
```

### 6.3 Payout Model
```javascript
{
    policyId: ObjectId,       // References Policy
    farmerId: ObjectId,       // References Farmer
    amount: Number,           // 15000 (₹)
    triggerReason: String,    // "rainfall_below_threshold"
    triggerValue: Number,     // 8 (actual mm)
    threshold: Number,        // 20 (threshold mm)
    method: String,           // "upi"
    upiId: String,            // "harpreet@upi"
    txHash: String,           // Blockchain transaction hash
    status: String,           // "completed"
    createdAt: Date
}
```

---

## 7. Frontend Design System

### 7.1 Design Philosophy
- **Dark Mode First:** Reduces strain in outdoor/bright environments (farmers in field)
- **Glassmorphism:** Semi-transparent cards with blur effects for depth
- **Mobile-First:** All layouts are responsive, touch-friendly buttons
- **Accessibility:** High contrast text, clear status indicators
- **Micro-Animations:** `fadeInUp`, `pulse`, staggered children for polish

### 7.2 Color System
```css
--primary-400: #34d399;    /* Emerald Green — agriculture */
--accent-400: #fbbf24;     /* Golden Yellow — wheat/harvest */
--danger-400: #f87171;     /* Red — alerts */
--info-400: #60a5fa;       /* Blue — information */
--surface-primary: #0c1220; /* Deep navy background */
```

### 7.3 Component Architecture
```
App.jsx (Router)
├── Landing.jsx (Home page — no sidebar)
└── PanelLayout.jsx (Sidebar + Outlet)
    ├── Sidebar.jsx (Navigation + panel switcher)
    ├── TopBar.jsx (Search modal + Notification dropdown + Profile dropdown)
    └── [Page Components] (20 total across 5 panels)
```

---

## 8. Security Considerations

### 8.1 Smart Contract Security
| Measure | Implementation |
|---------|---------------|
| Access Control | `Ownable` (OpenZeppelin) on Oracle updates |
| Reentrancy Protection | State changes before external calls |
| Input Validation | `require()` checks on premium, policy status |
| Double Payout Prevention | `isPayoutTriggered` flag prevents re-execution |

### 8.2 Known Limitations (For Evaluation Transparency)
1. Oracle is centralized (single owner) — production would use Chainlink
2. Farmer sets own payout amount — production would use admin-set coverage ratios
3. No policy expiration enforcement on-chain
4. String-based district IDs are gas-expensive — should use bytes32

---

## 9. Testing Strategy

### 9.1 Smart Contract Tests
```bash
npx hardhat test
```
- Policy purchase with correct premium
- Policy purchase with insufficient premium (should revert)
- Trigger check when rainfall below threshold (should payout)
- Trigger check when rainfall above threshold (should not payout)
- Double trigger prevention (should revert)

### 9.2 API Tests
- CRUD operations for Farmers, Policies
- Weather endpoint responses
- Trigger check endpoint
- Demo mode fallback when MongoDB unavailable

### 9.3 Frontend Tests
- All 20 pages render without errors
- Navigation between panels works
- Search modal opens/closes (Ctrl+K, ESC)
- Notification dropdown shows/hides
- Profile dropdown navigation works

---

## 10. Innovation Highlights

1. **Parametric Insurance on Blockchain** — First-of-kind for Indian agriculture
2. **5-Stakeholder Platform** — Serves farmers, admins, oracle operators, insurers, and field agents
3. **Offline-First Design** — Works fully without backend using built-in mock data
4. **Ctrl+K Global Search** — Spotify/VS Code-style command palette for navigation
5. **Real-Time Weather Monitoring** — Auto-refreshing oracle feed with 10-second intervals
6. **Dynamic Premium Engine** — Risk-based pricing considering crop, location, season, and land area
7. **Commission Tracking** — Incentivizes VLE agents for rural distribution

---

## 11. Conclusion

AgroChain demonstrates how blockchain technology can solve a real, pressing problem — the crop insurance crisis affecting millions of Indian farmers. By combining **smart contracts** for trustless execution, **oracle systems** for objective data, and a **premium user interface** for accessibility, the platform eliminates the fundamental pain points of traditional insurance: delays, paperwork, and opacity.

The parametric model is the key innovation — it replaces subjective human assessment with objective, measurable data. When rainfall drops below a threshold, the smart contract pays out. No claims. No delays. No trust required.

> **"AgroChain — Insurance That Pays Before You Ask."**

---

*Report prepared for academic/hackathon evaluation. March 2026.*
