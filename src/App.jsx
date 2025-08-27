import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './admin/layouts/AdminLayout';
import Dashboard from './admin/pages/Dashboard';
import Users from './admin/pages/Users';
import Bookings from './admin/pages/Bookings';
import Services from './admin/pages/Services';
import Gallery from './admin/pages/Gallery';
import Reports from './admin/pages/Reports';
import AdminLogin from './admin/pages/AdminLogin';

function App() {
  // For demo purposes, we'll assume user is logged in
  const isLoggedIn = true;

  return (
    <Router>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        {isLoggedIn ? (
          <Route path="/admin/*" element={
            <AdminLayout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/users" element={<Users />} />
                <Route path="/bookings" element={<Bookings />} />
                <Route path="/services" element={<Services />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/reports" element={<Reports />} />
              </Routes>
            </AdminLayout>
          } />
        ) : (
          <Route path="/admin/*" element={<Navigate to="/admin/login" />} />
        )}
        <Route path="*" element={<Navigate to={isLoggedIn ? "/admin" : "/admin/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;



