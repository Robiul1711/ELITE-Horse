import DashNavbar from '@/shared/dashNavbar/DashNavbar'
import Sidebar from '@/shared/sidebar/Sidebar'
import React from 'react'
import { Outlet } from 'react-router-dom'

const DashboardLayout = () => {
  return (
    <div className="flex flex-col h-screen min-h-screen overflow-hidden">
      <div className="sticky top-0 shadow-xl z-20">
        <DashNavbar />
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="">
          <Sidebar />
        </div>
        <div className="flex-1 overflow-auto p-5 md:p-6 lg:p-12">
          <Outlet />
        </div>
      </div>
      {/* <Footer /> */}

    </div>
  )
}

export default DashboardLayout
