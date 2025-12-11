import { useState, useEffect } from "react";
import { supabase } from "../SupabaseClient";
import { useNavigate } from "react-router-dom";
import "../assets/css/auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  // if logged in, redirect automatically
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) navigate("/dashboard");
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) navigate("/dashboard");
    });

    return () => subscription.unsubscribe();
  }, []);

  const signup = async () => {
    setMsg("");
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) setMsg(error.message);
    else navigate("/dashboard");
  };

  const login = async () => {
    setMsg("");
    const { error } = await supabase.auth.signInWithPassword({
      email, password
    });
    if (error) setMsg(error.message);
    else navigate("/dashboard");
  };

  return (
    <div className="auth-container">
      <h1>Covalent Login</h1>

      <div className="card">
        <input
          className="input"
          placeholder="Email"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="input"
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="btn-row">
          <button className="btn" onClick={signup}>Sign Up</button>
          <button className="btn primary" onClick={login}>Log In</button>
        </div>

        {msg && <p className="msg">{msg}</p>}
      </div>
    </div>
  );
}
