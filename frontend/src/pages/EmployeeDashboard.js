import React from 'react';
import { useNavigate } from 'react-router-dom';

const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const name = localStorage.getItem('employeeName');
  const employeeId = localStorage.getItem('employeeId');
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-2">Welcome, {name} ({employeeId})</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button onClick={()=>navigate('/employee/attendance')} className="p-4 rounded bg-blue-600 text-white">Attendance</button>
        <button onClick={()=>navigate('/employee/leave')} className="p-4 rounded bg-emerald-600 text-white">Leave Form</button>
      </div>
    </div>
  );
};
export default EmployeeDashboard;
