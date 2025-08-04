import React, { useEffect, useState } from "react";

export default function Leaderboard() {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:4000/api/leaderboard")
      .then(res => res.json())
      .then(data => {
        setLeaders(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="container">Loading leaderboard...</div>;
  if (!leaders.length) return <div className="container">No leaderboard data found.</div>;

  return (
    <div className="container">
      <h1>Leaderboard</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th style={{ textAlign: "right" }}>Donations</th>
          </tr>
        </thead>
        <tbody>
          {leaders.map((user, i) => (
            <tr key={i}>
              <td>{user.name}</td>
              <td style={{ textAlign: "right" }}>₹{user.donations}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
