import React from "react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link,useNavigate } from "react-router-dom";
function Dashboard() {
    // console.log("Dashboard Rendered");
    const navigate = useNavigate();
    const { logout,user } = useContext(AuthContext);
    const handleLogout = () => {
        logout();
        navigate("/login");
    };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg p-8 rounded-lg text-center">
        <h1 className="text-3xl font-bold">Welcome {user.name } </h1>
        <p className="mt-3 text-gray-700">You are successfully logged in.</p>
        <Link to="/age-calculator"className="block mt-6 bg-blue-500 text-white px-6 py-2 rounded">Calculate Age</Link>
        <button onClick={handleLogout} className="mt-4 bg-red-500 text-white px-6 py-2 rounded">Logout</button>
      </div>
    </div>
  );
}
export default Dashboard;