# 🌾 AgroChain — Insurance That Pays Before You Ask

<div align="center">

**A Blockchain-Powered Parametric Crop Insurance Platform for Indian Farmers**

[![Solidity](https://img.shields.io/badge/Solidity-0.8.20-363636?logo=solidity)](https://soliditylang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb)](https://www.mongodb.com/)
[![Polygon](https://img.shields.io/badge/Polygon-Amoy-8247E5?logo=polygon)](https://polygon.technology/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## 📋 Table of Contents

- [Problem Statement](#-problem-statement)
- [Our Solution](#-our-solution)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Smart Contracts](#-smart-contracts)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Running the Application](#-running-the-application)
- [Parametric Trigger Logic](#-parametric-trigger-logic)
- [User Panels](#-user-panels)
- [API Documentation](#-api-documentation)
- [Future Roadmap](#-future-roadmap)
- [Team](#-team)

---

## ❗ Problem Statement

India has **150M+ farmers**, yet **70% remain uninsured**. Traditional crop insurance suffers from:

| Problem | Impact |
|---------|--------|
| Manual claim filing | Farmers must navigate complex paperwork |
| 3–6 month payout delays | Financial distress during crop failure |
| Opaque assessment | Subjective loss estimation, trust deficit |
| High administrative costs | ~30% of premiums go to overhead |
| Low penetration | Only 30% of farmers are covered |

> **Result:** When crops fail, the most vulnerable farmers are left waiting months for uncertain payouts.

---

## 💡 Our Solution

**AgroChain** is a decentralized parametric crop insurance platform that eliminates the need for manual claims entirely.

### How It Works

```
Farmer Registers → Buys Policy (₹50–₹500) → Weather Monitored 24/7
                                                      ↓
                                        Rainfall < Threshold?
                                        ↓ YES              ↓ NO
                              Smart Contract Triggers    Policy Continues
                              Instant UPI Payout (₹)     Monitoring...
```

### Traditional Insurance vs AgroChain

| Feature | Traditional Insurance | AgroChain |
|---------|----------------------|-----------|
| Claim Process | Manual paperwork | **No claims needed** |
| Payout Speed | 3–6 months | **< 5 minutes** |
| Trust | Opaque | **Transparent (Blockchain)** |
| Cost | High overhead | **30% cheaper** |
| Assessment | Manual surveyors | **Automated (Oracle data)** |
| Availability | Urban-centric | **Mobile-first for rural** |

---

## ⭐ Key Features

- **🔗 Smart Contract Automation** — Policies and payouts are governed by immutable Solidity contracts on Polygon
- **🌧️ Parametric Triggers** — Rainfall/temperature data from oracles automatically triggers payouts when thresholds are breached
- **💸 Instant UPI Payouts** — Money sent directly to farmer wallets, no intermediaries
- **📡 Real-Time Oracle Monitoring** — Live weather data feed for 10+ Indian districts
- **🛡️ 5-Panel Dashboard System** — Farmer, Admin, Oracle, Insurer, and VLE Agent interfaces
- **📱 Mobile-First Design** — Responsive dark-mode UI built for rural smartphone users
- **🌐 Offline-First Architecture** — Fully functional with built-in mock data when backend is unavailable
- **🔍 Ctrl+K Global Search** — Search across all pages and features
- **🔔 Real-Time Notifications** — Alerts for low rainfall, payouts, policy status changes
- **📊 Analytics Dashboard** — Risk zones, premium trends, crop-wise breakdowns

---

## 🛠 Tech Stack

### Blockchain Layer
| Technology | Purpose |
|-----------|---------|
| **Solidity 0.8.20** | Smart contract language |
| **Hardhat** | Development framework, compilation, testing |
| **OpenZeppelin** | Secure contract libraries (Ownable, ReentrancyGuard) |
| **Polygon (Amoy Testnet)** | Low-cost EVM-compatible L2 blockchain |
| **ethers.js** | Blockchain interaction library |

### Backend
| Technology | Purpose |
|-----------|---------|
| **Node.js + Express** | REST API server |
| **MongoDB + Mongoose** | Database and ODM |
| **node-cron** | Scheduled trigger checks |
| **dotenv** | Environment configuration |

### Frontend
| Technology | Purpose |
|-----------|---------|
| **React 19 + Vite** | SPA framework and build tool |
| **React Router v7** | Client-side routing |
| **Recharts** | Data visualization (charts) |
| **Lucide React** | Icon library |
| **Vanilla CSS** | Custom design system (no Tailwind) |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React + Vite)                   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐ │
│  │  Farmer  │ │  Admin   │ │  Oracle  │ │ Insurer  │ │ Agent  │ │
│  │  Panel   │ │  Panel   │ │  Panel   │ │  Panel   │ │ Panel  │ │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘ └───┬────┘ │
│       └─────────────┴─────────────┴─────────────┴──────────┘      │
│                              │ API Calls                          │
└──────────────────────────────┼────────────────────────────────────┘
                               │
┌──────────────────────────────┼────────────────────────────────────┐
│                        BACKEND (Express.js)                       │
│  ┌──────────────┐  ┌────────────────┐  ┌───────────────────────┐ │
│  │  REST API    │  │ Weather Service│  │ Trigger Check (Cron)  │ │
│  │  /api/*      │  │ (IMD/OpenWx)   │  │ Every 6 hours         │ │
│  └──────┬───────┘  └───────┬────────┘  └──────────┬────────────┘ │
│         │                  │                      │              │
│  ┌──────┴──────────────────┴──────────────────────┴────────────┐ │
│  │                    MongoDB (Mongoose)                        │ │
│  │  Farmers │ Policies │ Payouts │ WeatherLogs                  │ │
│  └──────────────────────────────────────────────────────────────┘ │
└──────────────────────────────┼────────────────────────────────────┘
                               │ ethers.js
┌──────────────────────────────┼────────────────────────────────────┐
│                    BLOCKCHAIN (Polygon)                            │
│  ┌─────────────────────┐  ┌────────────────────────────────────┐ │
│  │  AgroChainOracle    │  │  AgroChainInsurance                │ │
│  │  - updateWeather()  │  │  - purchasePolicy()                │ │
│  │  - getRainfall()    │◄─┤  - checkTrigger()                  │ │
│  │  - getTemperature() │  │  - checkMultipleTriggers()         │ │
│  └─────────────────────┘  └────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

---

## ⛓ Smart Contracts

### AgroChainOracle.sol
Stores and serves weather data (rainfall, temperature) for each district. Only the contract owner (backend service) can update data.

```solidity
function updateWeather(string memory districtId, uint256 rainfall, uint256 temperature) external onlyOwner;
function getRainfall(string memory districtId) external view returns (uint256);
function getTemperature(string memory districtId) external view returns (uint256);
```

### AgroChainInsurance.sol
Core insurance logic — policy purchase (with ETH premium), parametric trigger checking against oracle data, and automatic payout execution.

```solidity
function purchasePolicy(string _crop, string _season, string _districtId, uint256 _payoutAmount, uint256 _rainfallThreshold) external payable;
function checkTrigger(uint256 _policyId) external;
function checkMultipleTriggers(uint256[] calldata _policyIds) external;
```

**Trigger Logic:**
```
IF oracle.getRainfall(district) < policy.rainfallThreshold
THEN → transfer payoutAmount to farmer wallet
     → emit PayoutTriggered event
```

---

## 📁 Project Structure

```
agrochain/
├── contracts/                    # Blockchain Layer
│   ├── contracts/
│   │   ├── AgroChainInsurance.sol   # Core insurance logic
│   │   └── AgroChainOracle.sol      # Weather oracle
│   ├── scripts/
│   │   └── deploy.js                # Deployment to Polygon
│   ├── hardhat.config.js
│   └── package.json
│
├── server/                       # Backend Layer
│   ├── models/
│   │   ├── Farmer.js                # Farmer schema
│   │   ├── Policy.js                # Policy schema
│   │   ├── Payout.js                # Payout schema
│   │   └── WeatherLog.js            # Weather history schema
│   ├── routes/
│   │   └── api.js                   # All REST endpoints
│   ├── services/
│   │   ├── weatherService.js        # Weather data fetching
│   │   └── payoutService.js         # UPI payout execution
│   ├── jobs/
│   │   └── triggerCheck.js          # Cron-based trigger checker
│   ├── server.js                    # Express entry point
│   └── package.json
│
├── client/                       # Frontend Layer
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx          # Navigation sidebar
│   │   │   ├── TopBar.jsx           # Search, notifications, profile
│   │   │   └── PanelLayout.jsx      # Panel wrapper with routing
│   │   ├── pages/
│   │   │   ├── Landing.jsx          # Landing/home page
│   │   │   ├── farmer/              # 5 farmer pages
│   │   │   ├── admin/               # 5 admin pages
│   │   │   ├── oracle/              # 3 oracle pages
│   │   │   ├── insurer/             # 3 insurer pages
│   │   │   └── agent/               # 4 agent pages
│   │   ├── services/
│   │   │   ├── api.js               # Backend API service
│   │   │   └── mockData.js          # Offline fallback data
│   │   ├── App.jsx                  # Router configuration
│   │   └── index.css                # Complete design system
│   ├── index.html
│   └── package.json
│
├── README.md                     # This file
└── PROJECT_REPORT.md             # Detailed project report
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** >= 18.x
- **npm** >= 9.x
- **MongoDB** (optional — app works without it using demo mode)
- **MetaMask** browser extension (optional — for blockchain interaction)

### 1. Clone the Repository
```bash
git clone https://github.com/your-repo/agrochain.git
cd agrochain
```

### 2. Install Dependencies
```bash
# Frontend
cd client && npm install

# Backend
cd ../server && npm install

# Smart Contracts
cd ../contracts && npm install
```

### 3. Environment Variables

**server/.env**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/agrochain
PRIVATE_KEY=your_wallet_private_key
RPC_URL=https://rpc-amoy.polygon.technology
```

**contracts/.env**
```env
PRIVATE_KEY=your_wallet_private_key
AMOY_RPC_URL=https://rpc-amoy.polygon.technology
```

---

## ▶️ Running the Application

### Frontend Only (Demo Mode — Recommended)
```bash
cd client
npm run dev
# → http://localhost:5173
```
> The app works fully with built-in mock data. No backend or blockchain needed.

### Full Stack
```bash
# Terminal 1: Backend
cd server && node server.js    # → http://localhost:5000

# Terminal 2: Frontend
cd client && npm run dev       # → http://localhost:5173
```

### Smart Contract Operations
```bash
cd contracts

# Compile contracts
npx hardhat compile

# Run tests
npx hardhat test

# Deploy to testnet
npx hardhat run scripts/deploy.js --network amoy

# Start local blockchain
npx hardhat node
```

---

## 🌧️ Parametric Trigger Logic

> **This is the core innovation of AgroChain.**

### What is Parametric Insurance?
Unlike traditional insurance that requires damage assessment, parametric insurance pays out automatically when a **measurable parameter** (like rainfall) crosses a **predefined threshold**.

### The Trigger Flow (4 Layers)

#### Layer 1: Weather Data Collection
```javascript
// server/services/weatherService.js
// Fetches real-time rainfall for each district
const weather = await getLatestWeather("ludhiana");
// → { rainfall: 8, temperature: 32, humidity: 45 }
```

#### Layer 2: Backend Cron Job (Every 6 Hours)
```javascript
// server/jobs/triggerCheck.js
for (const policy of activePolicies) {
  const weather = await getLatestWeather(policy.district);
  
  if (weather.rainfall < policy.rainfallThreshold) {
    // ⚡ TRIGGER! Rainfall is below safe limit
    await executePayout(policy._id, "rainfall_below_threshold", ...);
  }
}
```

#### Layer 3: Smart Contract On-Chain Verification
```solidity
// contracts/AgroChainInsurance.sol
function checkTrigger(uint256 _policyId) external {
    uint256 currentRainfall = oracle.getRainfall(policy.districtId);
    
    if (currentRainfall < policy.rainfallThreshold) {
        policy.isPayoutTriggered = true;
        payable(policy.farmer).transfer(policy.payoutAmount);
        emit PayoutTriggered(policy.id, policy.farmer, policy.payoutAmount);
    }
}
```

#### Layer 4: Frontend Alert Display
```jsx
// client/src/pages/farmer/Dashboard.jsx
{weather && weather.rainfall < 20 && (
  <div className="alert-banner">
    ⚠️ Low Rainfall Alert — Your policy may auto-trigger.
  </div>
)}
```

### Example Scenario
```
Farmer: Harpreet Singh (Ludhiana, Punjab)
Crop: Wheat | Season: Rabi
Premium Paid: ₹200 | Coverage: ₹15,000
Rainfall Threshold: < 20mm

Current Weather → Rainfall: 8mm (below 20mm threshold)

✅ Step 1: Oracle reports 8mm rainfall for Ludhiana
✅ Step 2: Backend cron detects 8mm < 20mm
✅ Step 3: Smart contract verifies and executes transfer
✅ Step 4: ₹15,000 sent to harpreet@upi
✅ Step 5: Dashboard shows "Low Rainfall Alert"
✅ Step 6: PayoutTriggered event emitted on-chain
```

---

## 🖥 User Panels

### 1. 👨‍🌾 Farmer Portal (`/farmer`)
- Dashboard with active policies, coverage, and weather
- Buy Insurance 4-step wizard (Crop → Location → Review → Pay)
- My Policies list with status tracking
- Live Weather Alerts for their district
- Wallet with UPI balance and transaction history

### 2. 🏛️ Admin Dashboard (`/admin`)
- Platform-wide KPIs and analytics
- Policy management table
- Registered farmers database
- District-level risk zone assessment
- Payout history with transaction hashes

### 3. 📡 Oracle Monitor (`/oracle`)
- Auto-refreshing live weather feed (10s interval)
- Smart contract trigger event logs
- Data source health dashboard (OpenWeather, Chainlink, IMD)

### 4. 🏦 Insurance Provider (`/insurer`)
- Premium vs Claims trend analytics
- Dynamic premium pricing engine
- Geographic risk heatmap with district risk scores

### 5. 🤝 VLE Agent (`/agent`)
- Online/offline mode indicator
- 3-step farmer onboarding wizard
- KYC verification queue (approve/reject)
- Commission tracker (15% per policy sold)

---

## 📡 API Documentation

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/farmers` | List all registered farmers |
| POST | `/api/farmers` | Register a new farmer |
| GET | `/api/farmers/:id` | Get farmer by ID |
| GET | `/api/policies` | List all insurance policies |
| POST | `/api/policies` | Create a new policy |
| GET | `/api/policies/farmer/:id` | Get policies for a farmer |
| GET | `/api/weather` | Get weather for all districts |
| GET | `/api/weather/:district` | Get weather for specific district |
| GET | `/api/districts` | List all monitored districts |
| GET | `/api/payouts` | List all executed payouts |
| POST | `/api/trigger-check` | Manually run trigger check |
| GET | `/api/admin/stats` | Platform-wide statistics |
| GET | `/api/admin/crop-stats` | Crop-wise analytics |
| GET | `/api/admin/risk-zones` | District risk assessment |

---

## 🔮 Future Roadmap

- [ ] **Chainlink VRF Integration** — Decentralized oracle for weather data
- [ ] **Multi-language Support** — Hindi, Punjabi, Marathi UI
- [ ] **Real UPI Integration** — Razorpay/PayU for actual payouts
- [ ] **IoT Sensor Network** — On-ground soil moisture and rainfall sensors
- [ ] **Crop Image AI** — Satellite-based crop health monitoring
- [ ] **Mobile App** — React Native for offline-first mobile experience
- [ ] **Governance Token** — DAO-based insurance pool management

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file.

---

## 👥 Team

Built as part of a blockchain-focused hackathon/academic project demonstrating the application of smart contracts to solve real-world agricultural insurance challenges in India.

---

<div align="center">
  <strong>🌾 AgroChain — Because farmers deserve insurance that works.</strong>
</div>
