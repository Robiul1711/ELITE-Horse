import DashNavbar from '@/shared/dashNavbar/DashNavbar'
import Sidebar from '@/shared/sidebar/Sidebar'
import React from 'react'
import { Outlet } from 'react-router-dom'

const DadhboardLayout = () => {
  return (
    <div>
      <div className='sticky top-0 shadow-xl z-20'>

        <DashNavbar/>
    </div>
        <div className=' flex h-screen min-h-screen'>
            <Sidebar/>
            <div className='w-full p-12'>
                <Outlet/>
            </div>
        </div>
    </div>
  )
}

export default DadhboardLayout