import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminHeader from '../../AdminComponents/AdminHeader/AdminHeader';
import RegisterStudent from '../../StudentComponents/RegisterStudent/RegisterStudent';
import { useAdminContext } from '../../../context/AdminContext';

const AdminStudentList = () => {
    const { triggerRefresh } = useAdminContext(); // kept as per your request
  
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/student/students')
      .then(res => res.json())
      .then(setStudents);
  }, [triggerRefresh]);

  return (
    <>
    <AdminHeader/>
    <RegisterStudent/>
    <ul>
      {students.map(student => (
        <li key={student._id}>
          <Link to={`/admin/student/${student._id}`}>{student.name}</Link>
        </li>
      ))}
    </ul>
    </>
    
  );
};

export default AdminStudentList;
