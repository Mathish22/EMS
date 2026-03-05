import React, { useState } from 'react';
import axios from '../axiosInstance';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const EmployeeLogin = () => {
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/employee-auth/login', { employeeId, password });
      localStorage.setItem('empToken', data.token);
      localStorage.setItem('employeeId', data.employeeId);
      localStorage.setItem('employeeName', data.name);
      toast.success('Login successful!', { autoClose: 1500, hideProgressBar: true });
      navigate('/employee');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="max-w-sm mx-auto p-4 bg-white rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Employee Login</h2>
      <form onSubmit={submit}>
        <input className="border p-2 rounded w-full mb-3" placeholder="Employee ID (e.g., E1234)" value={employeeId} onChange={e=>setEmployeeId(e.target.value)} />
        <input type="password" className="border p-2 rounded w-full mb-3" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="w-full px-4 py-2 rounded bg-blue-600 text-white">Login</button>
      </form>
    </div>
  );
};

export default EmployeeLogin;
