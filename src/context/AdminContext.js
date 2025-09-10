import React, { createContext, useContext, useState } from 'react';

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const logout = () => {
  setIsAuthenticated(false);
  localStorage.removeItem('token');

  // Dynamically remove either 'admin' or 'student'
  localStorage.removeItem('admin');
  localStorage.removeItem('student');
};


  const [triggerRefresh, setTriggerRefresh] = useState(false);

  const refresh = () => setTriggerRefresh(prev => !prev);

  return (
    <AdminContext.Provider value={{ isAuthenticated, setIsAuthenticated,  logout, triggerRefresh ,refresh,setTriggerRefresh }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdminContext = () => useContext(AdminContext);
