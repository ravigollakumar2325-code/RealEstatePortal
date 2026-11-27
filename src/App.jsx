import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, AppContext } from './context/AppContext';
import { useContext } from 'react';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
 
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useContext(AppContext);
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return children;
};
 
function AppRoutes() {
  return (
    <Router>
      <Toast />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <div className="d-flex flex-column min-vh-100 bg-body">
            <Navbar />
            <main className="flex-grow-1"><Home /></main>
            <footer className="bg-body-tertiary text-center py-3 border-top mt-auto">
              <p className="mb-0 text-muted small">&copy; 2026 PrimeEstates. All rights reserved.</p>
            </footer>
          </div>
        } />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}
 
function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
}
export default App;