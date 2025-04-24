import React from "react";
import TagLine from "../common/TagLine";
import { Title18, Title20, Title48 } from "../common/Title";
import LocationIcon from "../common/icons/LocationIcon";
import Button from "../common/Button";
import {FeaturedData} from "../AllData";
const Featured = () => {
  return (
    <div className="section-padding-x pb-[130px] bg-[#F5F5F5]">
      <TagLine>Featured</TagLine>
      <Title48 className={`mt-6 mb-10`}>Top Horses on the Market</Title48>
<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

      {FeaturedData.map((item) => (
        <div
        key={item.id}
        className=" p-3 bg-[#DFDFDF] rounded-2xl  max-w-[392px] w-full"
        >
          {  console.log(item?.img[0].img)}
          <div className="relative">
            <img src={item?.img[0].img} alt="" />
            <button className="p-[10px] bg-[#0084FF] rounded-[8px] text-white text-lg font-medium absolute bottom-0 left-0">
              {item.title}
            </button>
            <p className="absolute top-0 right-0 p-1.5 bg-black rounded-[4px]">
              {item.icon}
            </p>
          </div>
          <div className=" mt-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 ">
                <LocationIcon />
                <Title18>{item.location}</Title18>
              </div>
              <Title20 className={`!font-bold`}>${item.price}</Title20>
            </div>
            <Title20>{item.name}</Title20>
            <Title18 className={`flex items-center  gap-1.5`}>
              {" "}
              <span>{item.category}</span>,<span>{item.age}</span>,
              <span>{item.height}</span>,<span>{item.color}</span>
            </Title18>
            <Button
              className={`bg-primary text-white text-lg flex items-center justify-center`}
              name={item.action}
            />
          </div>
        </div>
      ))}
</div>
    </div>
  );
};

export default Featured;
