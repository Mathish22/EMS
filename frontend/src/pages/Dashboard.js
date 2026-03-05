import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ✅ Add this
import axios from '../axiosInstance';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const Dashboard = () => {
   
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
   const navigate = useNavigate();

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('/employees');
      setEmployees(res.data);
    } catch {
      toast.error('Error loading employees');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/employees/${id}`);
      toast.success('Deleted');
      fetchEmployees();
    } catch {
      toast.error('Failed to delete');
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Filter employees based on search input
  const filtered = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-800">Employee Dashboard</h2>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search employee by name..."
          className="w-full p-3 rounded border border-gray-300 shadow-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((emp) => (
          <motion.div
            key={emp._id}
            className="bg-white p-6 rounded-xl shadow-xl hover:scale-105 transition-all"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <img
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${emp.name}`}
              alt={emp.name}
              className="w-16 h-16 mb-3 rounded-full"
            />
            <h3 className="text-xl font-bold text-gray-800">{emp.name}</h3>
            <p className="text-sm text-gray-500">{emp.email}</p>
            <p className="text-sm font-semibold text-purple-600">{emp.position}</p>
            <div className="mt-4">
              <button
                onClick={() => handleDelete(emp._id)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Delete
              </button>
               <button
    onClick={() => navigate(`/edit/${emp._id}`)}
    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
  >
    Edit
  </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
