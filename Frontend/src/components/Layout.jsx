import React from 'react'
import { Outlet } from 'react-router-dom'
import { styles } from '../assets/dummyStyles'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

const layout = ({user, onLogout}) => {
  return (
    <div className={styles.layout.root}>
      <Navbar user = {user} onLogout={onLogout}/>
      <div className='flex'>
        <Sidebar/>
        <div className={styles.layout.mainContainer(false)}>
          <Outlet/>
        </div>
      </div>
    </div>
  )
}

export default layout