import React from "react";
import TagLine from "../common/TagLine";
import {Title48 } from "../common/Title";
import HorseCard from "./HorseCard";
const Featured = () => {
  return (
    <div className="section-padding-x pb-[130px] bg-[#F5F5F5]">
      <TagLine>Featured</TagLine>
      <Title48 className={`mt-6 mb-10`}>Top Horses on the Market</Title48>
<div className="">

     <HorseCard className={`grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6`}/>
</div>
    </div>
  );
};

export default Featured;
