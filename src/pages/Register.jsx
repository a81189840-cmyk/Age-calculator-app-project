import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import { getUsers, saveUsers } from "../utils/storage";
import { isValidEmail } from "../utils/validators";
function Register() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", email: "", password: "", confirmPassword: "", });
  const [error, setError] = useState("");
  const onChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value, }));
  };
  const onSubmit = (e) => {
    e.preventDefault(); setError("");
    const { name, email, password, confirmPassword } = user;
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) { setError("Please fill all fields."); return; }
    if (!isValidEmail(email)) { setError("Please enter a valid email."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (password !== confirmPassword) { setError("Passwords do not match."); return; }
    const users = getUsers();

    const existingUser = users.find(
      (item) => item.email === email
    );

    if (existingUser) {
      setError("Email already exists.");
      return;
    }
    const newUser = { name, email, password, };
    users.push(newUser);
    saveUsers(users);
    alert("Registration Successful!");
    navigate("/login");
  }
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form onSubmit={onSubmit} className="bg-white shadow-lg rounded-xl p-8 w-[ 400px ]">
        <h1 className="text-3xl font-bold text-center mb-6">Register</h1>
        {error && (<p className="text-red-500 text-center mb-4">{error}</p>)}
        <label className="block mb-2 font-semibold">Name</label>
        <input type="text" name="name" value={user.name} onChange={onChange} placeholder="Enter Name" className="w-full border p-3 rounded mb-4" />
        <label className="block mb-2 font-semibold">Email</label>
        <input type="email" name="email" value={user.email} onChange={onChange} placeholder="Enter Email" className="w-full border p-3 rounded mb-4" />
        <label className="block mb-2 font-semibold">Password</label>
        <input type="password" name="password" value={user.password} onChange={onChange} placeholder="Enter Password" className="w-full border p-3 rounded mb-4" />
        <label className="block mb-2 font-semibold">Confirm Password</label>
        <input type="password" name="confirmPassword" value={user.confirmPassword} onChange={onChange} placeholder="Confirm Password" className="w-full border p-3 rounded mb-6" />
        <Button text="Register" /></form>
    </div>
  );
}
export default Register;