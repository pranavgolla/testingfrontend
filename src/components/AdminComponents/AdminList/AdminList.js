import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminHeader from '../AdminHeader/AdminHeader';
import AdminRegister from '../AdminRegister/AdminRegister';
import { useAdminContext } from '../../../context/AdminContext';

const AdminList = () => {
  const {triggerRefresh} = useAdminContext();
  const [admins, setAdmins] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/admin')
      .then(res => res.json())
      .then(setAdmins);
  }, [triggerRefresh]);

  return (
    <>
    <AdminHeader />
    <AdminRegister/>
    <h2>Admin List</h2>
    <ul>
      {admins.map(admin => (
        <li key={admin._id}>
          <Link to={`/admin/${admin._id}`}>{admin.name}</Link>
        </li>
      ))}
    </ul>
    </>
  );
};

export default AdminList;
