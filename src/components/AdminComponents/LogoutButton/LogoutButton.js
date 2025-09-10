// src/components/LogoutButton.js
import { useAdmin } from '../../../context/AdminContext';
import { useNavigate } from 'react-router-dom';

const LogoutButton = () => {
  const { logout, token } = useAdmin();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!token) return null; // hide if not logged in

  return (
    <button onClick={handleLogout} style={{ float: 'right', margin: '10px' }}>
      Logout
    </button>
  );
};

export default LogoutButton;
