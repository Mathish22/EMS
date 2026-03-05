import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../axiosInstance';
import { toast } from 'react-toastify';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      toast.success('Login successful!', { autoClose: 1500, hideProgressBar: true });
      navigate('/add');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold mb-4 text-center text-purple-700">Login</h2>
        <input name="email" type="email" placeholder="Email" onChange={handleChange} className="w-full p-2 mb-4 border rounded" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full p-2 mb-4 border rounded" />
        <button className="w-full bg-purple-600 text-white p-2 rounded hover:bg-purple-700">Login</button>
      </form>
    </div>
  );
};

export default Login;
