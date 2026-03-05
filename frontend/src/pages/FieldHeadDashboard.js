import React, { useEffect, useState } from 'react';
import axios from '../axiosInstance';
import { toast } from 'react-toastify';

const FieldHeadDashboard = () => {
  const [fieldHeadId, setFieldHeadId] = useState('FH001');
  const [items, setItems] = useState([]);

  const load = async () => {
    const { data } = await axios.get(`/leaves/field-head/${fieldHeadId}`);
    setItems(data);
  };
  useEffect(()=>{ if(fieldHeadId) load(); },[fieldHeadId]);

  const act = async (id, type) => {
    await axios.post(`/leaves/${id}/${type}`);
    toast.success(type === 'approve' ? 'Approved' : 'Rejected', { autoClose: 1200 });
    load();
  };

  const download = (leave) => {
    const text = `Leave Form\n\nEmployee: ${leave.employeeName} (${leave.employeeId})\nAddress: ${leave.address}\nDestination: ${leave.destination}\nSubject: ${leave.subject}\nFrom: ${new Date(leave.fromDate).toLocaleDateString()}\nTo: ${new Date(leave.toDate).toLocaleDateString()}\nStatus: ${leave.status}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leave_${leave.employeeId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Field Head: Leave Tracker</h2>
      <div className="mb-3">
        <input className="border p-2 rounded" placeholder="Field Head ID" value={fieldHeadId} onChange={e=>setFieldHeadId(e.target.value)} />
        <button className="ml-2 px-3 py-2 rounded bg-blue-600 text-white" onClick={load}>Load</button>
      </div>
      <div className="space-y-3">
        {items.map(item => (
          <div key={item._id} className="p-3 border rounded flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <div><b>{item.employeeName}</b> ({item.employeeId})</div>
              <div>{item.subject}</div>
              <div>From {new Date(item.fromDate).toLocaleDateString()} to {new Date(item.toDate).toLocaleDateString()}</div>
              <div>Status: <b>{item.status}</b></div>
            </div>
            <div className="flex gap-2 mt-2 md:mt-0">
              <button onClick={()=>act(item._id,'approve')} className="px-3 py-2 rounded bg-emerald-600 text-white">Accept</button>
              <button onClick={()=>act(item._id,'reject')} className="px-3 py-2 rounded bg-rose-600 text-white">Reject</button>
              <button onClick={()=>download(item)} className="px-3 py-2 rounded bg-slate-700 text-white">Download</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default FieldHeadDashboard;
