import React from "react";
import TagLine from "../common/TagLine";
import { Title18, Title30, Title48 } from "../common/Title";
import Button from "../common/Button";
import { ServiceData } from "../AllData";
const Service = () => {
  return (
    <div className="section-padding-x bg-[#F5F5F5] pt-10 lg:pt-24 pb-10 lg:pb-20">
      <TagLine>Services</TagLine>
      <Title48 className={`mt-6`}>List Your Horse with Elite Horse Market</Title48>
      <Title18 className={`max-w-[968px] w-full  pt-2`}>
      Elite Horse Market is the dedicated platform for competition horses — built to connect serious riders and sellers across the UK and Europe.
      </Title18>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5 sm:mt-8 lg:mt-10">
        {ServiceData.map((item, index) => (
          <div
            key={index}
            className=" max-w-[824px] w-full bg-white rounded-[20px] shadow-[0px_4px_40px_rgba(0,0,0,0.1)] overflow-hidden"
          >
            <img
              src={item.img}
              alt=""
              className=" object-cover w-full h-[360px]"
            />
            <div className="p-4 lg:p-6">
              <Title30>{item.title}</Title30>
              <div className="flex flex-col lg:flex-row lg:items-center items-start justify-between lg:mt-3 gap-5 lg:gap-10">
                <Title18>{item.description}</Title18>
                <Button
                  icon={item.icon}
                  className={`bg-primary !gap-0 !p-2.5 !rounded-full flex items-center justify-center  hover:rotate-45  transition-all duration-300 `}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
