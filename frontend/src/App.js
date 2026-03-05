import { Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import AddEmployee from './pages/AddEmployee';
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import EditEmployee from './pages/EditEmployee';
import EmployeeLogin from './pages/EmployeeLogin';
import EmployeeDashboard from './pages/EmployeeDashboard';
import Attendance from './pages/Attendance';
import LeaveForm from './pages/LeaveForm';
import FieldHeadDashboard from './pages/FieldHeadDashboard';


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add" element={<ProtectedRoute><AddEmployee /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/edit/:id" element={<ProtectedRoute><EditEmployee /></ProtectedRoute>} />
        <Route path="/employee-login" element={<EmployeeLogin />} />
        <Route path="/employee" element={<EmployeeDashboard />} />
        <Route path="/employee/attendance" element={<Attendance />} />
        <Route path="/employee/leave" element={<LeaveForm />} />
        <Route path="/field-head" element={<FieldHeadDashboard />} />

      </Routes>
    </>
  );
}

export default App;
