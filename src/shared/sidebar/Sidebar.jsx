import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { AiFillHome } from "react-icons/ai";
import { BiSolidSearch } from "react-icons/bi";
import { FaHeart } from "react-icons/fa6";
import { BiSolidSpreadsheet } from "react-icons/bi";
import { FaUser } from "react-icons/fa";
import { ChevronLeft, ChevronRight } from 'lucide-react'; // Using Lucide React for arrow icons

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`h-screen bg-[#6B6B6B]/40 text-[#6B6B6B] shadow-lg transition-all duration-300 ${isOpen ? "w-80" : "w-20"} overflow-hidden`}>
      
      {/* Dashboard & Toggle Button */}
      <div>
        <button 
          onClick={toggleSidebar} 
          className={`flex items-center justify-between p-3 text-lg w-full mt-10 transition-all duration-300 ${isOpen ? 'pl-10' : 'justify-center'}`}
        >
          <div className="flex items-center gap-4">
            <AiFillHome className="text-2xl" />
            <span className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${isOpen ? "opacity-100 max-w-[180px]" : "opacity-0 max-w-0"}`}>
              Dashboard
            </span>
          </div>
          
          {/* Arrow icon */}
          <span className={`transition-transform duration-300 `}>
            {isOpen ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
          </span>
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="space-y-4 mt-4">
        <SidebarItem icon={<BiSolidSearch className="text-2xl" />} text="Saved Search" path="/dashboard/save-search" isOpen={isOpen} />
        <SidebarItem icon={<FaHeart className="text-2xl" />} text="Saved Ads" path="/dashboard/save-ads" isOpen={isOpen} />
        <SidebarItem icon={<BiSolidSpreadsheet className="text-2xl" />} text="My Ads" path="/dashboard/my-ads" isOpen={isOpen} />
        <SidebarItem icon={<FaUser className="text-2xl" />} text="My Profile" path="/dashboard/profile" isOpen={isOpen} />
      </nav>
    </div>
  );
};

const SidebarItem = ({ icon, text, path, isOpen }) => {
  return (
    <NavLink 
      to={path}
      className={({ isActive }) =>
        `relative group block transition-all duration-300 ${
          isActive ? 'bg-white text-primary' : 'hover:bg-white hover:text-primary'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <div className="absolute left-0 top-0 h-full w-2 bg-black rounded-r-md" />
          )}
          <div
            className={`flex items-center gap-4 p-3 text-lg transition-all duration-300 ${
              isOpen ? "pl-10" : "justify-center"
            }`}
          >
            <span>{icon}</span>
            <span
              className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
                isOpen ? "opacity-100 max-w-[180px]" : "opacity-0 max-w-0"
              }`}
            >
              {text}
            </span>
          </div>
        </>
      )}
    </NavLink>
  );
};

export default Sidebar;
