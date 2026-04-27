# 🌾 Agri-Chain: Decentralized Agricultural Supply Chain

**📍 Locality:** Patna, Bihar, India
**📅 Date:** April 2026

Agri-Chain is a Web3-based decentralized application (dApp) designed to connect farmers directly with buyers. It uses Ethereum smart contracts to eliminate intermediaries and implements a trustless escrow system—funds are released only after delivery confirmation.

---

## 🛠️ Prerequisites

Ensure the following tools are installed:

* **Node.js** (v18+)
* **MetaMask** (Browser Extension)
* **Ganache** (Local Ethereum Blockchain)

---

## 🚀 Step 1: Smart Contract Setup & Deployment

### 1. Navigate to Project Root

```bash
cd AgriChain
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Compile Smart Contracts

```bash
npx hardhat compile
```

### 4. Start Local Blockchain

* Open **Ganache**
* Click **Quickstart**
* Ensure RPC is running at:

```
http://127.0.0.1:7545
```

### 5. Deploy Contract

```bash
npx hardhat run scripts/deploy.js --network ganache
```

### 6. Save Contract Address ⚠️

After deployment, copy the contract address from terminal output:

```
Deployed to: 0x...
```

---

## 💻 Step 2: Frontend Setup

### 1. Navigate to Frontend

```bash
cd agrichain-ui
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Contract Address

Edit the file:

```
src/context/Web3Context.jsx
```

Replace:

```javascript
const CONTRACT_ADDRESS = "YOUR_CONTRACT_ADDRESS";
```

With your deployed address:

```javascript
const CONTRACT_ADDRESS = "0x...";
```

### 4. Start Development Server

```bash
npm run dev
```

### 5. Open Application

```
http://localhost:5173
```

---

## 🔄 Resetting Blockchain State (Important)

Use this when restarting Ganache or preparing for a demo.

### 1. Reset Ganache

* Restart Ganache or click **Reset Workspace**
* This clears all transactions and contracts

---

### 2. Redeploy Contract

```bash
npx hardhat run scripts/deploy.js --network ganache
```

* Copy the **new contract address**
* Update it again in:

```
src/context/Web3Context.jsx
```

---

### 3. Clear MetaMask Cache (Critical)

To avoid `CALL_EXCEPTION` errors:

* Open **MetaMask**
* Go to:

  ```
  Settings → Advanced
  ```
* Click:

  ```
  Clear activity tab data
  ```
* Repeat for all accounts (Farmer & Buyer)

---

## 🎭 Demo Flow (State Machine Walkthrough)

### 👨‍🌾 Step 1: Farmer

* Connect MetaMask (Farmer account)
* List a crop:

  ```
  Example: Shahi Litchi (Muzaffarpur)
  ```

---

### 🛒 Step 2: Buyer

* Switch MetaMask account
* Purchase crop
* Observe:

  * ETH deducted
  * Funds locked in escrow

---

### 🚚 Step 3: Farmer

* Click:

  ```
  Ship Order
  ```
* State updates to *Shipped*

---

### ✅ Step 4: Buyer

* Click:

  ```
  Confirm Receipt
  ```
* Escrow releases ETH to farmer

---

## ⚙️ Tech Stack

* **Smart Contracts:** Solidity + Hardhat
* **Frontend:** React (Vite) + TailwindCSS
* **Blockchain:** Ganache (Local Ethereum)
* **Wallet:** MetaMask

---

## ⚠️ Common Issues

### MetaMask Errors

* Always clear activity after resetting Ganache

### Contract Not Found

* You forgot to redeploy after reset

### Transaction Fails

* Wrong network selected in MetaMask
* Ensure:

  ```
  RPC URL: http://127.0.0.1:7545
  ```

---

## 📌 Notes

* This project uses a **local blockchain**, not mainnet/testnet
* Data resets when Ganache restarts
* Always redeploy contracts after reset

---

## 📈 Future Improvements

* IPFS integration for crop metadata
* Role-based access control
* Real-time logistics tracking
* Deployment on public testnet (e.g., Sepolia)

---

## 👨‍💻 Author

Built for decentralized agriculture innovation in Bihar.

---
