import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
function Navbar() {
  const { isAuthenticated, logout } = useContext(AuthContext);
  return (
    <nav className="bg-black text-white flex justify-between items-center px-10 py-5">
      <h1 className="text-2xl font-bold"> Age Calculator App</h1>
      <ul className="flex gap-8">
        {isAuthenticated ?
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/age-calculator">Age Calculator</Link></li>
            <li><button onClick={logout}>Logout</button></li>
          </> : <>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/login">Login</Link></li>
          </>
        }
      </ul>
    </nav>
  );
}
export default Navbar;