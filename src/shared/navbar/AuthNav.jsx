import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from "@/assets/images/logo.png";
import Favourite from '@/components/common/icons/Favourite';
import { Title18 } from '@/components/common/Title';
import Button from '@/components/common/Button';
import { FbIcons, InstaIcons, MenuIcons } from '@/lib/CustomIcons';

const AuthNav = () => {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  return (
    <header
      className={`${isHomePage ? "fixed" : "sticky"} top-0 w-full px-4 md:px-8 lg:px-[140px] py-4 flex items-center justify-between gap-4 z-50 transition-all duration-300 `}
    >
      {/* Left Side (Socials) */}
      <div className="flex gap-3 md:gap-5">
        <FbIcons className="w-10 h-10 md:w-14 md:h-14" />
        <InstaIcons className="w-10 h-10 md:w-14 md:h-14" />
      </div>

      {/* Center (Logo) */}
      <div className="flex justify-center">
        <Link to="/">
          <img src={Logo} alt="ELITE" className="h-8 md:h-10 lg:h-20 object-contain" />
        </Link>
      </div>

      {/* Right Side (Menu) */}
      <div className="flex items-center gap-4 md:gap-6">
        {/* You can add Favourite or Login Button here if needed */}
        <MenuIcons />
      </div>
    </header>
  );
};

export default AuthNav;
