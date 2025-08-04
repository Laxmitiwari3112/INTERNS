// // // backend/server.js
// // const express = require("express");
// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Dummy intern user data
// const dummyUser = {
//   name: "Laxmi Tiwari",
//   referralCode: "laxmitiwari2025",
//   totalDonations: 1500,
//   rewards: [
//     { id: 1, title: "Free T-Shirt", unlocked: true },
//     { id: 2, title: "Discount Coupon", unlocked: false },
//     { id: 3, title: "Early Access Pass", unlocked: true },
//   ],
// };

// // Dummy leaderboard data
// const leaderboard = [
//   { name: "Alice", donations: 2000 },
//   { name: "Bob", donations: 1800 },
//   { name: "Laxmi Tiwari", donations: 1500 },
//   { name: "Charlie", donations: 1000 },
// ];

// // Endpoint to get user info
// app.get("/api/user", (req, res) => {
//   res.json(dummyUser);
// });

// // Endpoint to get leaderboard
// app.get("/api/leaderboard", (req, res) => {
//   res.json(leaderboard);
// });

// // Start server
// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => {
//   console.log(`Backend server running on http://localhost:${PORT}`);
// });
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Dummy saved user in backend
const dummyUser = {
  username: "laxmi",
  password: "123456",
  email: "laxmi@gmail.com",
  name: "Laxmi Tiwari",
  referralCode: "laxmitiwari2025",
  totalDonations: 1500,
  rewards: [
    { id: 1, title: "Free T-Shirt", unlocked: true },
    { id: 2, title: "Discount Coupon", unlocked: false },
    { id: 3, title: "Early Access Pass", unlocked: true },
  ],
};

// Dummy leaderboard data
const leaderboard = [
  { name: "Alice", donations: 2000 },
  { name: "Bob", donations: 1800 },
  { name: "Laxmi Tiwari", donations: 1500 },
  { name: "Charlie", donations: 1000 },
];

// POST /api/login (login check)
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  if (username === dummyUser.username && password === dummyUser.password) {
    return res.json({
      success: true,
      user: {
        name: dummyUser.name,
        referralCode: dummyUser.referralCode,
        totalDonations: dummyUser.totalDonations,
        rewards: dummyUser.rewards,
      },
    });
  } else {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

// Add this route below your login and leaderboard routes
app.get("/api/user", (req, res) => {
  const { name, referralCode, totalDonations, rewards } = dummyUser;
  res.json({ name, referralCode, totalDonations, rewards });
});

// GET /api/leaderboard
app.get("/api/leaderboard", (req, res) => {
  res.json(leaderboard);
});

// Start server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
