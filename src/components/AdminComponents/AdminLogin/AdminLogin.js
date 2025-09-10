// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAdminContext } from '../../../context/AdminContext';

// const AdminLogin = () => {
//   const [formData, setFormData] = useState({ email: '', password: '' });
//   const { setIsAuthenticated } = useAdminContext();
//   const navigate = useNavigate();

//   // Handle input changes
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Check auth status on mount
//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       setIsAuthenticated(true);
//       navigate('/admins');
//       // You can fetch admin profile here if needed
//     } else {
//       setIsAuthenticated(false);
//     }
//   }, [navigate, setIsAuthenticated]);

//   // Handle login form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch('http://localhost:5000/api/admin/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (res.ok && data.token) {
//         localStorage.setItem('token', data.token);
//         setIsAuthenticated(true);
//         localStorage.setItem("admin", JSON.stringify(data));

//         navigate('/admins');
//       } else {
//         alert(data.message || 'Login failed');
//       }
//     } catch (error) {
//       console.error('Login error:', error);
//       alert('Something went wrong. Please try again.');
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         name="email"
//         type="email"
//         placeholder="Email"
//         value={formData.email}
//         onChange={handleChange}
//         required
//       />
//       <input
//         name="password"
//         type="password"
//         placeholder="Password"
//         value={formData.password}
//         onChange={handleChange}
//         required
//       />
//       <button type="submit">Login</button>
//     </form>
//   );
// };

// export default AdminLogin;
