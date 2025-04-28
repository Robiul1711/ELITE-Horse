import HorseCard from "@/components/home/HorseCard";
import ProfileLeft from "@/components/profile/ProfileLeft";
import ProfileRight from "@/components/profile/ProfileRight";
import React from "react";

const ProfilePage = () => {
  return (
    <div className="section-padding-x py-10 md:py-[120px]">
      {/* Profile Section */}
      <div className="w-full flex flex-col lg:flex-row justify-between gap-6 mb-10 md:mb-[100px]">
        {/* Left Column - Stacked on top for mobile */}
        <div className="w-full lg:w-[65%]">
          <ProfileLeft />
          {/* <Description/> */}
        </div>
        
        {/* Right Column - Moves below on mobile */}
        <div className="w-full lg:w-[35%] mt-6 lg:mt-0">
          <ProfileRight />
        </div>
      </div>

      {/* Horse Cards Section */}
      <div>
        <HorseCard className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6" />
      </div>
    </div>
  );
};

export default ProfilePage;