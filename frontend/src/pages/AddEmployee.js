import React, { useState } from 'react';
import axios from '../axiosInstance';
import { toast } from 'react-toastify';

const AddEmployee = () => {
  const [form, setForm] = useState({
    name: '', age: '', bloodGroup: '', contactNumber: '', address: '', position: '',
    password: '', fingerprint: '', photo: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm(prev => ({ ...prev, photo: reader.result }));
    reader.readAsDataURL(file);
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/employees', {
        ...form,
        age: form.age ? Number(form.age) : undefined
      });
      toast.success(`Employee created. ID: ${data.employeeId}`, { autoClose: 2000 });
      setForm({ name:'', age:'', bloodGroup:'', contactNumber:'', address:'', position:'', password:'', fingerprint:'', photo:'' });
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Error creating employee');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Add Employee</h2>
      <form onSubmit={submit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input className="border p-2 rounded" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
          <input className="border p-2 rounded" name="age" placeholder="Age" value={form.age} onChange={handleChange} />
          <input className="border p-2 rounded" name="bloodGroup" placeholder="Blood Group" value={form.bloodGroup} onChange={handleChange} />
          <input className="border p-2 rounded" name="contactNumber" placeholder="Contact Number" value={form.contactNumber} onChange={handleChange} />
          <input className="border p-2 rounded col-span-2" name="address" placeholder="Address" value={form.address} onChange={handleChange} />
          <input className="border p-2 rounded" name="position" placeholder="Position" value={form.position} onChange={handleChange} />
          <input className="border p-2 rounded" name="password" type="password" placeholder="Set Login Password" value={form.password} onChange={handleChange} required />
          <input className="border p-2 rounded" name="fingerprint" placeholder="Fingerprint (demo text)" value={form.fingerprint} onChange={handleChange} />
          <input className="border p-2 rounded col-span-2" type="file" accept="image/*" onChange={handlePhoto} />
        </div>
        <button className="mt-4 px-4 py-2 rounded bg-blue-600 text-white">Create Employee</button>
      </form>
    </div>
  );
};

export default AddEmployee;
