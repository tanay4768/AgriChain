# 🌾 Agri-Chain: Decentralized Agricultural Supply Chain

**Locality:** Built for the agricultural sector of Patna, Bihar, India.
**Date:** April 2026

Agri-Chain is a Web3 supply chain decentralized application (dApp) designed to connect farmers directly with retail buyers. By utilizing Ethereum smart contracts, it eliminates middlemen and secures funds in a trustless escrow until physical delivery is confirmed.

---

## 🛠️ Prerequisites

Before running this project, ensure you have the following installed:
* Node.js (v18 or higher)
* MetaMask Browser Extension
* Ganache (Local Ethereum Blockchain)

---

## 🚀 Step 1: Smart Contract Setup & Deployment

1. Open your terminal and navigate to the root directory (AgriChain).
2. Install the necessary Hardhat dependencies:
    npm install

3. Compile the Solidity smart contract:
    npx hardhat compile

4. Open the Ganache application and start a "Quickstart" workspace. Ensure the RPC server is running on http://127.0.0.1:7545.
5. Deploy the smart contract to your local Ganache blockchain:
    npx hardhat run scripts/deploy.js --network ganache

6. IMPORTANT: The terminal will output a contract address (e.g., 0x5Fb...). Copy this address.

---

## 💻 Step 2: Frontend Setup

1. Open a new terminal window and navigate into the frontend directory:
    cd agrichain-ui

2. Install the React and Tailwind dependencies:
    npm install

3. Open src/context/Web3Context.jsx in your code editor.
4. Locate the CONTRACT_ADDRESS variable and paste the address you copied from Step 1.
5. Start the Vite development server:
    npm run dev

6. Open your browser and navigate to http://localhost:5173.

---

## 🔄 How to Reset the Blockchain State

If you need to wipe the slate clean for a fresh presentation or if you restarted your computer, follow these exact steps to prevent MetaMask JSON-RPC errors:

### 1. Reset Ganache
* Close Ganache and reopen it, or click the Restart button in the Ganache UI. This wipes all previous transactions and resets the block counter to 0.

### 2. Redeploy the Contract
Because the blockchain was wiped, your old contract no longer exists.
* Run the deployment script again:
    npx hardhat run scripts/deploy.js --network ganache
* Copy the *new* contract address and update CONTRACT_ADDRESS in src/context/Web3Context.jsx.

### 3. Clear MetaMask "Ghost" Data (Crucial)
MetaMask still remembers the transaction history from your previous session. If you try to transact now, it will throw a CALL_EXCEPTION.
* Open the MetaMask extension.
* Click the three vertical dots (top right) -> Settings.
* Go to Advanced.
* Click "Clear activity tab data" (or "Clear nonce data").
* Do this for both your Farmer account and your Customer account.

---

## 🎭 Demonstration Script

To properly demonstrate the state machine during an evaluation:
1. Connect as Farmer: Login via MetaMask and deploy a new crop (e.g., Shahi Litchi from Muzaffarpur).
2. Connect as Buyer: Switch your active MetaMask account. Purchase the crop. Note that the ETH is deducted, but held in escrow.
3. Switch to Farmer: Click "Ship Order" to update the logistics state.
4. Switch to Buyer: Click "Confirm Receipt" to release the escrowed ETH to the Farmer's wallet.