import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("popxUser"));

    if (user && user.email === email && user.password === password) {
      navigate("/profile");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <form className="container" onSubmit={handleLogin}>
      <h2>Signin to your PopX account</h2>

      <input placeholder="Email Address" onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />

      <button className="primary">Login</button>
    </form>
  );
}