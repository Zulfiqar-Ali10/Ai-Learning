import React, { useState } from "react";
import axios from "axios";
import { connectSocket } from "./socket";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); // clear previous errors
    try {
      const res = await axios.post("http://localhost:4000/auth/signin", {
        email,
        password,
      });

      const { tokens, user } = res?.data?.data;

      // console.log("✅ Login successful:", user);
      connectSocket(user, tokens.accessToken); // 🧠 Use token properly
    } catch (err) {
      const msg =
        err.response?.data?.message || "Something went wrong during login.";
      console.error("❌ Login failed:", msg);
      setError(msg);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        /><br /><br />
        <button type="submit">Login</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
}