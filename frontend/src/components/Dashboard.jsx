import React, { useEffect, useState } from "react";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:4000/api/user")
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="container">Loading...</div>;
  if (!user) return <div className="container">Failed to load user data.</div>;

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Referral Code:</strong> {user.referralCode}</p>
      <p><strong>Total Donations Raised:</strong> ${user.totalDonations}</p>

      <h2>Rewards / Unlockables</h2>
      <ul>
        {user.rewards.map(reward => (
          <li key={reward.id}>
            {reward.title} — <span style={{ color: reward.unlocked ? "#bb86fc" : "#666" }}>
              {reward.unlocked ? "Unlocked" : "Locked"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}