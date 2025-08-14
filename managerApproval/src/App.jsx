import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Seller from './Components/Seller';
import Manager from './Components/Manager';
import Login from './Components/Login';

const App = () => {
  const navigate = useNavigate();
  const [loggedOut, setLoggedOut] = useState(false);

  const logoutHandler = () => {
    setLoggedOut(true); 
  };

  // 🔁 Reacts to logout
  useEffect(() => {
    if (loggedOut) {
      navigate('/');
      setLoggedOut(false); 
    }
  }, [loggedOut, navigate]);

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/manager" element={<Manager logoutHandler={logoutHandler} />} />
      <Route path="/seller" element={<Seller logoutHandler={logoutHandler} />} />
    </Routes>
  );
};

export default App;
