const express = require("express");
const app = express();

app.use(express.json());

// HOME
app.get("/", (req, res) => {
  res.json({ message: "EcoTrace Backend Running 🚀" });
});

// DASHBOARD API
app.get("/api/dashboard", (req, res) => {
  res.json({
    ecoScore: 82,
    carbonUsed: 120,
    monthlyLimit: 200,
    suggestion: "Use public transport more 🚆"
  });
});

// USER API (dummy for now)
app.post("/api/user", (req, res) => {
  res.json({
    message: "User saved successfully",
    data: req.body
  });
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});