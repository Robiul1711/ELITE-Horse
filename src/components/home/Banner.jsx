import React, { useState, useEffect } from "react";
import Button from "../common/Button";
import SearchArea from "./SearchArea";
import BannerFacebook from "../common/icons/BannerFacebook";
import BannerInsta from "../common/icons/BannerInsta";

const Banner = ({ items, bannerText }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % items?.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className=" flex flex-col">
      <div
        className="w-full min-h-[700px] sm:min-h-[800px]  bg-cover bg-center  text-white transition-all duration-1000 relative"
        style={{ backgroundImage: `url(${items[currentIndex]})` }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>

        <div className="flex flex-col xlg:flex-row px-4  sm:px-8 xl:px-0 items-center justify-center gap-5 xl:gap-8 xl:py-24 xlg:py-48  sm:pt-32 pt-20 xl:justify-between w-full relative">
          <div className="xl:ml-[140px]  max-w-[746px] flex flex-col xl:gap-[50px] text-center xl:text-left  ">
            <div className="flex flex-col gap-4">
              <h1 className="text-[#F5F5F5] font-bold text-[22px] sm:text-[32px] lg:text-[40px] xl:text-[64px] xlg:text-[56px] leading-tight">
                {bannerText[0]}
              </h1>
              <p className="text-[#F5F5F5] font-normal text-sm md:text-base lg:leading-8">
                {bannerText[1]}
              </p>
            </div>

            <div className="flex flex-col mt-6 md:mt-10 xl:mt-0 sm:flex-row gap-4 items-center xl:justify-start justify-center  sm:gap-6 w-full">
              <Button
                name={`Browse Listings`}
                className={`bg-primary lg:px-[50px] px-7 lg:!py-4 py-2`}
              />
              <Button path={"/signup"}
                name={`Create Account`}
                className={`bg-faded-gray lg:px-[50px] px-7 lg:!py-4 py-2  backdrop-blur-custom `}
              />
            </div>
          </div>

          <div className="">
            <SearchArea />
          </div>
        </div>

        {/* socialBanner */}

        <div className="absolute  bottom-10 left-36 xlg:flex hidden items-center gap-3 px-7 py-[13px] rounded-[28px] bg-[rgba(11,0,0,0.33)] backdrop-blur-[18.010753631591797px]">
          <span className=" cursor-pointer"><BannerFacebook/></span>
          <span className=" cursor-pointer"><BannerInsta/></span>
        </div>

        {/* Dots Pagination */}
        <div className="absolute hidden sm:block xl:bottom-36 xlg:bottom-20 bottom-6 left-1/2 transform -translate-x-1/2">
          {items?.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-4 h-4 mx-2 rounded-full transition-all duration-300 ${
                currentIndex === index ? "bg-white" : "bg-gray-500"
              }`}
            ></button>
          ))}
        </div>
      </div>

      <div className=" flex items-center justify-center w-full bg-primary py-6">
        <div className=" flex items-center gap-6">
          <p className="lg:text-[24px] sm:text-lg text-base text-[#F5F5F5] font-normal">
            <span className=" underline inline-block">491</span>{" "}
            <span>Horses listed</span>
          </p>
          <Button
            name={`Advertise`}
            className={`bg-faded-gray lg:px-[50px] px-7 lg:!py-4 py-2  backdrop-blur-custom `}
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
