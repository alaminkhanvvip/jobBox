import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../shared/Navbar'

function MainLayout() {
  return (
    <div className='max-w-7xl mx-auto px-4'>
      <Navbar />
      <Outlet />
    </div>
  )
}

export default MainLayout