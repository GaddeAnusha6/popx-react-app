import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes"
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("popxUser", JSON.stringify(form));
    navigate("/login");
  };

  return (
    <form className="container" onSubmit={handleSubmit}>
      <h2>Create your PopX account</h2>

      <input placeholder="Full Name*" onChange={e => setForm({...form, name:e.target.value})}/>
      <input placeholder="Phone number*" onChange={e => setForm({...form, phone:e.target.value})}/>
      <input placeholder="Email address*" onChange={e => setForm({...form, email:e.target.value})}/>
      <input type="password" placeholder="Password*" onChange={e => setForm({...form, password:e.target.value})}/>
      <input placeholder="Company name" onChange={e => setForm({...form, company:e.target.value})}/>

      <p>Are you an Agency?</p>
      <label><input type="radio" checked onChange={()=>{}}/> Yes</label>
      <label><input type="radio" /> No</label>

      <button className="primary">Create Account</button>
    </form>
  );
}