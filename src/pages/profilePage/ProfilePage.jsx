import HorseCard from "@/components/home/HorseCard";
import ProfileLeft from "@/components/profile/ProfileLeft";
import ProfileRight from "@/components/profile/ProfileRight";
import React from "react";

const ProfilePage = () => {
  return (
    <div className="section-padding-x py-[120px]">
      <div className=" w-full flex justify-between gap-6 mb-[100px]">
        <div className="flex flex-col  w-[65%]">
          <ProfileLeft />
          {/* <Description/> */}
        </div>
        <div className="flex flex-col  w-[35%]">
          <ProfileRight />
        </div>
      </div>
      <div>
        <HorseCard className={`grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6`} />
      </div>
    </div>
  );
};

export default ProfilePage;
