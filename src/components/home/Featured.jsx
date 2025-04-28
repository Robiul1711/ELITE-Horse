import React from "react";
import TagLine from "../common/TagLine";
import {Title48 } from "../common/Title";
import HorseCard from "./HorseCard";
const Featured = () => {
  return (
    <div className="section-padding-x pb-10 lg:pb-[130px] bg-[#F5F5F5]">
      <TagLine>Featured</TagLine>
      <Title48 className={` mt-4 lg:mt-6 mb-5 lg:mb-10`}>Top Horses on the Market</Title48>
<div className="">

     <HorseCard className={` grid grid-cols-1 sm:grid-cols-2 xmd:grid-cols-3 xlg:grid-cols-4 gap-6`}/>
</div>
    </div>
  );
};

export default Featured;
