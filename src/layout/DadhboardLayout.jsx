import DashNavbar from '@/shared/dashNavbar/DashNavbar'
import Sidebar from '@/shared/sidebar/Sidebar'
import React from 'react'
import { Outlet } from 'react-router-dom'

const DadhboardLayout = () => {
  return (
    <div>
        <DashNavbar/>
        <div className='flex'>
            <Sidebar/>
            <div className='w-full p-12'>
                <Outlet/>
            </div>
        </div>
    </div>
  )
}

export default DadhboardLayout