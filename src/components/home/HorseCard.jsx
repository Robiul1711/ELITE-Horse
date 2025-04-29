import React from 'react'
import { Title18, Title20, Title48 } from "../common/Title";
import LocationIcon from "../common/icons/LocationIcon";
import Button from "../common/Button";
import {FeaturedData} from "../AllData";
const HorseCard = ({className,slice}) => {
  const FeaturedData2 = slice ? FeaturedData.slice(0, slice) : FeaturedData
  return (
    <div className={className}>
          {FeaturedData2.map((item) => (
        <div
        key={item.id}
        className=" p-3 bg-[#DFDFDF] rounded-2xl  w-full"
        >
          {  console.log(item?.img[0].img)}
          <div className="relative">
            <img src={item?.img[0].img} alt="" className='w-full' />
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
            <p className={`flex flex-wrap  lg:text-[12px] xlg:text-lg items-center  gap-1.5 text-secondary`}>
              {" "}
              <span>{item.category}</span>,<span>{item.age}</span>,
              <span>{item.height}</span>,<span>{item.color}</span>
            </p>
            <Button
              className={`bg-primary !py-3 text-white text-lg flex items-center justify-center`}
              name={item.action}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default HorseCard