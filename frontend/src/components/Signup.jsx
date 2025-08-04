// const Signup = () => {
//   return (
//     <div className="card">
//       <h2>Sign Up</h2>
//       <input placeholder="Name" />
//       <input placeholder="Email" type="email" />
//       <input placeholder="Password" type="password" />
//       <button>Sign Up</button>
//     </div>
//   );
// };

// export default Signup;
import React, { useState } from "react";

export default function Signup({ onSignup }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    if (!username.trim() || !password.trim() || !email.trim()) {
      alert("Please fill all fields.");
      return;
    }
    onSignup(username);
  };

  return (
    <div className="container">
      <h1>Sign Up</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          autoComplete="username"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          autoComplete="new-password"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          autoComplete="email"
        />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

