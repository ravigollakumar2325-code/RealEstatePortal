import { createContext, useState, useEffect } from 'react';
import { initialProperties, initialEnquiries } from '../data/mockData';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [isRTL, setIsRTL] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState('admin');

  const [toasts, setToasts] = useState([]);
  const [properties, setProperties] = useState(initialProperties);
  const [enquiries, setEnquiries] = useState(initialEnquiries);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  }, [theme, isRTL]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter(t => t.id !== id)), 3000);
  };

  const login = (email, role) => {
    setIsLoggedIn(true);
    let displayName = role === 'admin' ? "Rajesh Kumar (Admin)" : "Priya Sharma (Agent)";
    setUser({ email: email || `${role}@primeestates.com`, name: displayName });
    setUserRole(role);
    addToast(`Welcome back, ${displayName}!`, 'success');
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setUserRole('admin');
    addToast('Logged out successfully.', 'info');
  };

  const addProperty = (prop) => {
    setProperties([{ ...prop, id: Date.now(), status: 'Available', agent: user?.name.split(' ')[0] || 'Admin', image: prop.image || "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1080&auto=format&fit=crop" }, ...properties]);
    addToast('Property listed successfully!', 'success');
  };

  const deleteProperty = (id) => {
    setProperties(properties.filter(p => p.id !== id));
    addToast('Property deleted!', 'danger');
  };

  const updateEnquiryStatus = (id, status) => {
    setEnquiries(enquiries.map(e => e.id === id ? { ...e, status } : e));
    addToast(`Lead marked as ${status}`, 'info');
  };

  return (
    <AppContext.Provider value={{
      theme, setTheme, isRTL, setIsRTL, isLoggedIn, user, login, logout, userRole,
      toasts, addToast, properties, addProperty, deleteProperty, enquiries, updateEnquiryStatus
    }}>
      {children}
    </AppContext.Provider>
  );
};