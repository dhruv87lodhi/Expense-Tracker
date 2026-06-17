import React from 'react'
import { navbarStyles } from '../assets/dummyStyles'
import img1 from '../assets/logo.png'
import { useNavigate } from 'react-router-dom'
import { useRef } from 'react'
import { useState } from 'react'
import { FiChevronDown } from "react-icons/fi";

const Navbar = ({ user: propUser, onLogout }) => {
  const navigate = useNavigate();
  const menuRef = useRef();

  const [menuOpen, setMenuOPen] = useState(false);

  const user = propUser || {
    name: "",
    email: "",
  }

  return (
    <header className={navbarStyles.header}>
        <div className={navbarStyles.container}>

          {/* logo */}
          <div className={navbarStyles.logoContainer}>
            <div onClick={() => navigate('/')} className={navbarStyles.logoImage}>
              <img src={img1} alt="logo" />
            </div>
            <span className={navbarStyles.logoText}>Expense Tracker</span>
          </div>

          {/* if user is present */}
          <div className={navbarStyles.userContainer} ref={menuRef}>
            <button onClick={() => setMenuOPen(!menuOpen)} className={navbarStyles.userButton}>
              <div className='relative'>
                <div className={navbarStyles.userAvatar}>
                {user?.name?.[0]?.toUpperCase() || "U"}
              </div>
              <div className={navbarStyles.statusIndicator}></div>
              </div>
              <div className={navbarStyles.userTextContainer}>
                <p className={navbarStyles.userName}>{user?.name || "user"}</p>
                <p className={navbarStyles.userEmail}>{user?.email || "user@expancetracker.com"}</p>
              </div>
              <FiChevronDown className={navbarStyles.chevronIcon(menuOpen)}/>
            </button>
          </div>
        </div>
    </header>
  )
}

export default Navbar