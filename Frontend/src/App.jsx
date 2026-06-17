import React from 'react'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Income from './pages/Income'
import Expence from './pages/Expence'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'

const App = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const navigate = useNavigate();

  const clearAuth = () => {
    try {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      sessionStorage.removeItem("user");
      sessionStorage.removeItem("token");
    } catch (err) {
      console.error("clear auth error");
    }
    setUser(null);
  }

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
  }

  return (
    <>
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route element={<Layout user={user} onLogout={handleLogout} />}>
          <Route path='/' element={<Dashboard />} />
          <Route path='/income' element={<Income />} />
          <Route path='/expense' element={<Expence />} />
          <Route path='/profile' element={<Profile />} />
        </Route>
      </Routes>
    </>
  )
}

export default App