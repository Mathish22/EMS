import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

  // Set theme on load
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b shadow"><div className="max-w-6xl mx-auto px-4 py-3 flex gap-4 items-center">
      <h1 className="text-xl font-bold text-purple-600 dark:text-white">Employee Manager</h1>
      <div className="space-x-4 flex items-center">
        <button onClick={() => setDark(!dark)} className="text-sm px-3 py-1 bg-gray-200 dark:bg-gray-600 dark:text-white rounded">
          {dark ? '☀️ Light' : '🌙 Dark'}
        </button>
        <Link to="/add" className="text-blue-600 dark:text-blue-300">Add</Link>
        <Link to="/dashboard" className="text-blue-600 dark:text-blue-300">Dashboard</Link>
        <button onClick={handleLogout} className="text-red-600 font-semibold">Logout</button>
      </div>
    <a href="/register" className="text-sm">Register</a>
<a href="/login" className="text-sm">Admin Login</a>
<a href="/employee-login" className="text-sm">Employee Login</a>
<a href="/add" className="text-sm">Add Employee</a>
<a href="/dashboard" className="text-sm">Admin Dashboard</a>
<a href="/employee" className="text-sm">Employee Dashboard</a>
<a href="/field-head" className="text-sm">Field Head</a>
</div></nav>
  );
};

export default Navbar;
