import { useState } from "react";
import axios from "axios";

const API = "https://taskmanager-hq7j.onrender.com/api";

export default function Login({ login }) {
  const [email, setEmail] = useState("conor@example.com");
  const [password, setPassword] = useState("password123");
  const [isRegister, setIsRegister] = useState(false);
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("Please wait...");
    try {
      const res = await axios.post(
        `${API}/${isRegister ? "register" : "login"}`,
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );
      login(res.data.token);
    } catch (err) {
      setMsg(err.response?.data?.error || "Failed – check email/password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>TaskMaster</h1>
        <p style={{color:"#718096", marginBottom:"30px"}}>Conor Griffin – Cloud App Dev 2025</p>
        <form onSubmit={submit}>
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="submit">{isRegister ? "Register" : "Login"}</button>
        </form>
        <p style={{marginTop:"25px"}}>
          <button type="button" onClick={() => setIsRegister(!isRegister)}
            style={{background:"none", border:"none", color:"#667eea", fontWeight:"bold", cursor:"pointer"}}>
            {isRegister ? "Have account? Login" : "No account? Register"}
          </button>
        </p>
        {msg && <p style={{marginTop:"20px", fontWeight:"bold", color: msg.includes("wait") ? "blue" : "red"}}>{msg}</p>}
      </div>
    </div>
  );
}