console.log("Server file loaded");

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const dataPath = path.join(__dirname, "data.json");

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.post("/api/send-money", (req, res) => {
  const { amount } = req.body;

  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

  if (amount > data.wallet.institutionBalance) {
    return res.status(400).json({ message: "Insufficient funds" });
  }

  data.wallet.institutionBalance -= amount;
  data.wallet.studentBalance += amount;
  data.project.released += amount;

  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

  res.json({ message: "Grant released successfully" });
});

app.listen(PORT, () => {
  console.log("Backend running on http://localhost:5000");
});