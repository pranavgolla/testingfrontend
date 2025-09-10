import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAdminContext } from '../../../context/AdminContext';

const StudentHeader = () => {
  const { logout } = useAdminContext();
  const navigate = useNavigate();

  useEffect(() => {
    const student = localStorage.getItem("student");
    if (!student) {
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "10px" }}>
      <Link to="/student">Home</Link>
      <Link to="/student/info">Student Info</Link>
      <Link to="/student/tests">Tests</Link>
      <button onClick={handleLogout} style={{ marginLeft: "10px" }}>
        Logout
      </button>
    </nav>
  );
};

export default StudentHeader;
