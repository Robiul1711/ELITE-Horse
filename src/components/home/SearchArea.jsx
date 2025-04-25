import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Arrow from "../common/icons/Arrow";
import { Select } from "antd";
import { Link } from "react-router-dom";

const SearchArea = () => {
  const { handleSubmit, setValue } = useForm();

  const horses_for_sale = [
    { value: "arabian", label: "Arabian" },
    { value: "thoroughbred", label: "Thoroughbred" },
    { value: "quarter-horse", label: "Quarter Horse" },
    { value: "appaloosa", label: "Appaloosa" },
    { value: "mustang", label: "Mustang" },
    { value: "friesian", label: "Friesian" },
    { value: "andalusian", label: "Andalusian" },
    { value: "akhal-teke", label: "Akhal-Teke" },
    { value: "morgan", label: "Morgan" },
    { value: "paint-horse", label: "Paint Horse" },
  ];

  const discipline = [
    { value: "dressage", label: "Dressage" },
    { value: "show-jumping", label: "Show Jumping" },
    { value: "eventing", label: "Eventing" },
    { value: "endurance", label: "Endurance" },
    { value: "western-pleasure", label: "Western Pleasure" },
    { value: "reining", label: "Reining" },
    { value: "barrel-racing", label: "Barrel Racing" },
    { value: "polo", label: "Polo" },
    { value: "vaulting", label: "Vaulting" },
    { value: "trail-riding", label: "Trail Riding" },
    { value: "hunter", label: "Hunter" },
    { value: "racing", label: "Racing" },
    { value: "driving", label: "Driving" },
    { value: "cross-country", label: "Cross Country" },
  ];

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="lg:mt-10 xl:mr-[148px] flex flex-col gap-6  xlg:w-[566px] xl:mt-[300px] xl:mb-[100px] p-4 lg:p-6 rounded-[32px] border border-fadeColor bg-gray-900 bg-opacity-40 backdrop-blur-lg">
      <div className="px-6 border-l-[1px] border-customWhite flex flex-col gap-4">
        <p className="text-customWhite text-[24px] xl:text-[30px] font-medium">
          Find Your Perfect Horse
        </p>
        <p className="text-customWhite text-sm lg:text-base lg:leading-8 font-normal">
          Select your preferences and let us do the rest. Start your journey
          with Elite in just a few clicks.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 lg:gap-6"
      >
        <div className=" flex sm:flex-row flex-col items-center gap-2 w-full">
          <div className="w-full !text-primary border-[1px] border-[#BABABA] p-1   rounded-lg bg-white">
            <Select
              showSearch
              placeholder="Horses for sale"
              optionFilterProp="children"
              // onChange={handleCityChange}
              filterOption={(input, option) =>
                option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
              }
              className="w-full !border-none !text-black !ring-0  custom-select-placeholder  custom-white-select"
            >
              {horses_for_sale?.map((city) => (
                <Option key={city.value} value={city.value}>
                  {city.label}
                </Option>
              ))}
            </Select>
          </div>
          <div className="w-full !text-primary border-[1px] border-[#BABABA] p-1   rounded-lg bg-white custom-white-select">
            <Select
              showSearch
              placeholder="Discipline"
              optionFilterProp="children"
              // onChange={handleCityChange}
              filterOption={(input, option) =>
                option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
              }
              className="w-full !border-none !text-black !ring-0  custom-select-placeholder "
            >
              {discipline.map((city) => (
                <Option key={city.value} value={city.value}>
                  {city.label}
                </Option>
              ))}
            </Select>
          </div>
        </div>

        <Link
          to="/elite-horse/search-results"
          type="submit"
          className=" sm:text-lg hover:bg-opacity-80 hover:shadow-lg py-1.5 xlg:py-3 px-4 font-normal w-full rounded-[100px] bg-primary transition-all duration-300 flex justify-center items-center gap-2 text-customWhite group"
        >
          <p>Search</p>
          <span className="transition-transform duration-300 group-hover:rotate-45">
            <Arrow />
          </span>
        </Link>
      </form>
    </div>
  );
};

export default SearchArea;
