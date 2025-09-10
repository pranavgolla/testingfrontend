import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAdminContext } from "../../../context/AdminContext";

const AdminHeader = () => {
  const { logout } = useAdminContext();
  const navigate = useNavigate();

  const adminId = JSON.parse(localStorage.getItem("admin"))?._id;

  useEffect(() => {
    // Redirect to home if admin key is not in localStorage
    const admin = localStorage.getItem("admin");
    if (!admin) {
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "10px" }}>
      {/* <Link to="/register">Register</Link> */}
      <Link to="/admins">Admin List</Link>
      {/* <Link to="/admin/studentregister">Student Register</Link> */}
      <Link to="/admin/studentlist">Student List</Link>
      {adminId && (
        <Link to={`/admin/testseries/${adminId}`}>Create Test Series</Link>
      )}
      <Link to="/admin/attempts">Attempt</Link>

      <button onClick={handleLogout} style={{ marginLeft: "10px" }}>
        Logout
      </button>
    </nav>
  );
};

export default AdminHeader;
