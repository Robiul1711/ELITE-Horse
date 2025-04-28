import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { AiFillHome } from "react-icons/ai";
import { BiSolidSearch } from "react-icons/bi";
import { FaHeart } from "react-icons/fa6";
import { BiSolidSpreadsheet } from "react-icons/bi";
import { FaUser } from "react-icons/fa";
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);

  const toggleSidebar = () => {
    if (isLargeScreen) {
      setIsOpen(!isOpen);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      const isLarge = window.innerWidth >= 1024;
      setIsLargeScreen(isLarge);

      // On small screen: no toggle, always closed look (w-12)
      if (!isLarge) {
        setIsOpen(false);
      } else {
        setIsOpen(true); // On large screen, start open
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      className={`h-screen bg-[#6B6B6B]/40  text-[#6B6B6B] shadow-lg transition-all duration-300
        ${isLargeScreen ? (isOpen ? "w-60 lg:w-64 xlg:w-72" : "w-20") : "w-12"} overflow-hidden`}
    >
      {/* Dashboard & Toggle Button */}
      <div>
        <button 
          onClick={toggleSidebar} 
          className={`flex items-center justify-between p-3 text-lg w-full mt-10 transition-all duration-300 ${
            isOpen && isLargeScreen ? 'pl-10' : 'justify-center'
          } ${
            isLargeScreen ? '' : 'cursor-default'
          }`}
          disabled={!isLargeScreen}
        >
          <div className="flex items-center gap-4">
            <AiFillHome className="text-2xl" />
            <span
              className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
                isLargeScreen && isOpen ? "opacity-100 max-w-[180px]" : "opacity-0 max-w-0"
              }`}
            >
              Dashboard
            </span>
          </div>

          {/* Arrow icon only on large screens */}
          {isLargeScreen && (
            <span className="transition-transform duration-300">
              {isOpen ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
            </span>
          )}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="space-y-4 mt-4">
        <SidebarItem icon={<BiSolidSearch className="text-2xl" />} text="Saved Search" path="/dashboard/save-search" isOpen={isOpen} isLargeScreen={isLargeScreen} />
        <SidebarItem icon={<FaHeart className="text-2xl" />} text="Saved Ads" path="/dashboard/save-ads" isOpen={isOpen} isLargeScreen={isLargeScreen} />
        <SidebarItem icon={<BiSolidSpreadsheet className="text-2xl" />} text="My Ads" path="/dashboard/my-ads" isOpen={isOpen} isLargeScreen={isLargeScreen} />
        <SidebarItem icon={<FaUser className="text-2xl" />} text="My Profile" path="/dashboard/profile" isOpen={isOpen} isLargeScreen={isLargeScreen} />
      </nav>
    </div>
  );
};

const SidebarItem = ({ icon, text, path, isOpen, isLargeScreen }) => {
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
              isOpen && isLargeScreen ? "pl-10" : ""
            }`}
          >
            <span>{icon}</span>
            <span
              className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
                isLargeScreen && isOpen ? "opacity-100 max-w-[180px]" : "opacity-0 max-w-0"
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
