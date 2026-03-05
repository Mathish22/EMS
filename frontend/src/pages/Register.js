import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../axiosInstance';
import { toast } from 'react-toastify';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
  const res = await axios.post('/auth/register', form);
  console.log(res.data);
  toast.success('Registered successfully!');
  navigate('/login');
} catch (err) {
  console.error(err.response); // Add this
  toast.error(err.response?.data?.message || 'Registration failed');
}

  };

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold mb-4 text-center text-purple-700">Register</h2>
        <input name="name" placeholder="Name" onChange={handleChange} className="w-full p-2 mb-4 border rounded" />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} className="w-full p-2 mb-4 border rounded" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full p-2 mb-4 border rounded" />
        <button className="w-full bg-purple-600 text-white p-2 rounded hover:bg-purple-700">Register</button>
      </form>
    </div>
  );
};

export default Register;
