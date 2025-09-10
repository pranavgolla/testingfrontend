import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const StudentDetails = () => {
  const { studentId } = useParams();
  const [student, setStudent] = useState(null);
  const [editName, setEditName] = useState('');
  const id=studentId|| JSON.parse(localStorage.getItem("student"))?._id;

  useEffect(() => {
    fetch(`http://localhost:5000/api/student/student/${id}`)
      .then(res => res.json())
      .then(data => {
        setStudent(data);
        setEditName(data.name);
      });
  }, [id]);

  const handleUpdate = async () => {
    await fetch(`http://localhost:5000/api/student/student/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: editName })
    });
    alert('Student updated');
  };



  if (!student) return <div>Loading...</div>;

  return (
    <div>
      <h3>Edit Student</h3>
      <input value={editName} onChange={e => setEditName(e.target.value)} />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
};

export default StudentDetails;
