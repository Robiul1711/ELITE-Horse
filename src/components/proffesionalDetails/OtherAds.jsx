import React from "react";
import { Title48 } from "../common/Title";
import HorseCard from "../home/HorseCard";

const OtherAds = () => {
  return (
    <div className="space-y-6">
      <Title48>Other ads from this sellers</Title48>
      <HorseCard className={`grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6`}  slice={4}/>

    </div>
  );
};

export default OtherAds;
