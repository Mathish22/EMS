import React, { useEffect, useState } from 'react';
import axios from '../axiosInstance';
import { toast } from 'react-toastify';

const Attendance = () => {
  const employeeId = localStorage.getItem('employeeId');
  const [fingerprint, setFingerprint] = useState('');
  const [records, setRecords] = useState([]);

  const refresh = async () => {
    const { data } = await axios.get(`/attendance/my/${employeeId}`);
    setRecords(data);
  };
  useEffect(()=>{ refresh(); },[]);

  const checkIn = async () => {
    try {
      await axios.post('/attendance/check-in', { employeeId, fingerprint });
      toast.success('Check-in recorded', { autoClose: 1200 });
      refresh();
    } catch (e) { toast.error(e?.response?.data?.message || 'Error'); }
  };
  const checkOut = async () => {
    try {
      await axios.post('/attendance/check-out', { employeeId, fingerprint });
      toast.success('Check-out recorded', { autoClose: 1200 });
      refresh();
    } catch (e) { toast.error(e?.response?.data?.message || 'Error'); }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 bg-white rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Attendance</h2>
      <input className="border p-2 rounded w-full mb-3" placeholder="Enter your fingerprint (demo)" value={fingerprint} onChange={e=>setFingerprint(e.target.value)} />
      <div className="flex gap-3 mb-4">
        <button onClick={checkIn} className="px-4 py-2 rounded bg-blue-600 text-white">Morning Check-In</button>
        <button onClick={checkOut} className="px-4 py-2 rounded bg-indigo-600 text-white">Evening Check-Out</button>
      </div>
      <div>
        <h3 className="font-semibold mb-2">Daily Records</h3>
        <ul className="list-disc pl-5">
          {records.map((r, i)=>(
            <li key={i}>
              {new Date(r.date).toLocaleDateString()} — In: {r.checkIn?new Date(r.checkIn).toLocaleTimeString():'—'} | Out: {r.checkOut?new Date(r.checkOut).toLocaleTimeString():'—'}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default Attendance;
