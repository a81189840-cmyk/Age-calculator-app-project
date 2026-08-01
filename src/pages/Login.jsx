import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import { AuthContext } from "../context/AuthContext";
import { getUsers} from "../utils/storage";
function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext)
  const [user, setUser] = useState({ email: "", password: "", });
  const [errors, setErrors] = useState({ email: "", password: "", login: "", });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value, }));
    setErrors((prev) => ({
      ...prev, [name]: "", login: "",
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();0
    const { email, password } = user;
    let newErrors = { email: "", password: "", login: "", };

    if (email.trim() === "") { newErrors.email = "Email is required"; }

    if (password.trim() === "") { newErrors.password = "Password is required"; }

    if (newErrors.email || newErrors.password) {
      setErrors(newErrors);
      return;
    }
    const users = getUsers();
    const existingUser = users.find((item) => item.email === email && item.password === password);
    if (!existingUser) {
      setErrors({ ...newErrors, login: "Invalid Email or Password", });
      return;
    }
    login(existingUser);
    alert("Login Successful");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-xl p-8 w-[ 400px ]">
        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>
        {errors.login && (<p className="text-red-500 text-center mb-4"> {errors.login}</p>)}

        <Input label="Email" type="email" name="email" value={user.email} onChange={handleChange} placeholder="Enter Email" error={errors.email} />

        <Input label="Password" type="password" name="password" value={user.password} onChange={handleChange} placeholder="Enter Password" error={errors.password} />
        <Button text="Login" type="submit" />

      </form>
    </div>
  );
}
export default Login;