import React, { useEffect, useState } from 'react';
import axios from '../axiosInstance';
import { toast } from 'react-toastify';

const LeaveForm = () => {
  const employeeId = localStorage.getItem('employeeId');
  const [me, setMe] = useState(null);
  const [fieldHeadId, setFieldHeadId] = useState('');
  const [destination, setDestination] = useState('');
  const [subject, setSubject] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  useEffect(()=>{
    (async ()=>{
      const { data } = await axios.get(`/employees/me/${employeeId}`);
      setMe(data);
    })();
  },[employeeId]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/leaves', { employeeId, fieldHeadId, destination, subject, fromDate, toDate });
      toast.success('Leave sent', { autoClose: 1500 });
      setDestination(''); setSubject(''); setFromDate(''); setToDate('');
    } catch (e) { toast.error(e?.response?.data?.message || 'Error'); }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Leave Form</h2>
      {me && (
        <div className="mb-4 p-3 rounded bg-slate-50 border">
          <div><b>Name:</b> {me.name}</div>
          <div><b>Address:</b> {me.address}</div>
          <div><b>ID:</b> {me.employeeId}</div>
        </div>
      )}
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input className="border p-2 rounded" placeholder="Field Head ID" value={fieldHeadId} onChange={e=>setFieldHeadId(e.target.value)} required/>
        <input className="border p-2 rounded" placeholder="Destination" value={destination} onChange={e=>setDestination(e.target.value)} />
        <input className="border p-2 rounded md:col-span-2" placeholder="Subject" value={subject} onChange={e=>setSubject(e.target.value)} />
        <input type="date" className="border p-2 rounded" value={fromDate} onChange={e=>setFromDate(e.target.value)} required/>
        <input type="date" className="border p-2 rounded" value={toDate} onChange={e=>setToDate(e.target.value)} required/>
        <button className="px-4 py-2 rounded bg-emerald-600 text-white md:col-span-2">Send</button>
      </form>
    </div>
  );
};
export default LeaveForm;
