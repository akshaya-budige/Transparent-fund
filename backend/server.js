const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, "data.json");

/* ---------- Utility ---------- */
function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { transactions: [], balance: 100000 };
  }
  return JSON.parse(fs.readFileSync(DATA_FILE));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

/* ---------- Routes ---------- */

// Health check
app.get("/", (req, res) => {
  res.send("Backend running successfully 🚀");
});

// Send Payment
app.post("/api/send-payment", (req, res) => {
  const { amount, to } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  const data = readData();

  if (data.balance < amount) {
    return res.status(400).json({ message: "Insufficient funds" });
  }

  data.balance -= amount;
  data.transactions.push({
    type: "SEND",
    to: to || "Student Wallet",
    amount,
    date: new Date().toISOString()
  });

  writeData(data);

  res.json({ message: "Payment sent successfully" });
});

// Wallet balance
app.get("/api/wallet", (req, res) => {
  const data = readData();
  res.json({
    balance: data.balance,
    transactions: data.transactions
  });
});

// Fund tracking
app.get("/api/tracking", (req, res) => {
  const data = readData();
  res.json(data.transactions);
});

// NFT placeholder
app.post("/api/nft", (req, res) => {
  res.json({ message: "NFT mint simulated (demo)" });
});

// Token placeholder
app.post("/api/token", (req, res) => {
  res.json({ message: "Grant token issued (demo)" });
});

// Smart contract placeholder
app.get("/api/contracts", (req, res) => {
  res.json({
    contract: "GrantDistributionContract",
    status: "Active"
  });
});

/* ---------- Start Server ---------- */
app.listen(PORT, () => {
  console.log("Backend starting...");
  console.log(`Backend running on http://localhost:${PORT}`);
});