import React, { useState, useRef, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { ChevronDown } from "lucide-react";
import { Title20 } from "../common/Title";
import FilterIcon from "../common/icons/FilterIcon";
import ArrowFilter from "../common/icons/ArrowFilter";
import { Checkbox } from "@/components/ui/checkbox";
import {
  BreedData,
  CategoryData,
  ColorData,
  CompetitionLevelData,
  DisciplineData,
  SexlData,
  TrainingLevelData,
} from "../AllData";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "antd";

// FilterSection: re-usable collapsible checkbox section
const FilterSection = ({ title, items, control }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div className="flex flex-col bg-[#DFDFDF] border border-[#BABABA] text-primary rounded-2xl p-4 overflow-hidden">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Title20>{title}</Title20>
        <ChevronDown
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-0" : "-rotate-90"
          }`}
        />
      </div>

      <div
        ref={contentRef}
        className={`transition-all duration-300 ease-in-out overflow-hidden`}
        style={{
          height: `${contentHeight}px`,
          opacity: isOpen ? 1 : 0.8,
        }}
      >
        <div className="flex flex-col gap-4 pt-2 mt-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between text-[#6B6B6B] border-b-[1px] pb-2.5 border-b-[#6B6B6B]"
            >
              <p className="text-sm">{item.title}</p>
              <Controller
                name={`${title}.${item.title}`}
                control={control}
                defaultValue={false}
                render={({ field }) => (
                  <Checkbox 
                    
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const FilterHorse = ({ FilterOpen, setFilterOpen }) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const locationContentRef = useRef(null);
  const [locationHeight, setLocationHeight] = useState(0);

  useEffect(() => {
    if (locationContentRef.current) {
      setLocationHeight(
        isLocationOpen ? locationContentRef.current.scrollHeight : 0
      );
    }
  }, [isLocationOpen]);

  const filterSections = [
    { title: "Category", items: CategoryData },
    { title: "Discipline", items: DisciplineData },
    { title: "Training Level", items: TrainingLevelData },
    { title: "Competition Level", items: CompetitionLevelData },
    { title: "Height", items: CompetitionLevelData },
    { title: "Sex", items: SexlData },
    { title: "Age", items: CompetitionLevelData },
    { title: "Breed", items: BreedData },
    { title: "Sireline", items: CompetitionLevelData },
    { title: "Mareline", items: CompetitionLevelData },
    { title: "Colour", items: ColorData },
  ];

  const onSubmit = (data) => {
    console.log("FILTER FORM DATA:", data);
  };

  const [mile, setMile] = useState([5, 250]);
  const handleSliderChange = (value) => {
    if (Array.isArray(value) && value.length === 2) {
      setMile(value.sort((a, b) => a - b));
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full flex flex-col lg:gap-6 gap-3"
    >
      {/* Filter Header */}
      <div className="xmd:p-4 p-2 bg-[#F5F5F5] shadow-custom flex justify-between lg:gap-4 gap-2 w-full xmd:mt-0 mt-4">
        <div className="flex gap-2 items-center">
          <FilterIcon />
          <p className="lg:text-[24px] md:text-lg text-base text-[#222] font-medium">
            Filter
          </p>
        </div>
        <ArrowFilter />
      </div>

      {/* Location Filter Section */}
      <div className="flex flex-col bg-[#DFDFDF] border border-[#BABABA] text-primary rounded-2xl p-4 overflow-hidden">
        <div
          className="flex justify-between items-center cursor-pointer"
          onClick={() => setIsLocationOpen(!isLocationOpen)}
        >
          <Title20>Location</Title20>
          <ChevronDown
            className={`transition-transform duration-300 ${
              isLocationOpen ? "rotate-0" : "-rotate-90"
            }`}
          />
        </div>

        <div
          ref={locationContentRef}
          className={`transition-all duration-300 ease-in-out overflow-hidden`}
          style={{
            height: `${locationHeight}px`,
            opacity: isLocationOpen ? 1 : 0.8,
          }}
        >
          <RadioGroup
            defaultValue="option-one"
            className="flex flex-col gap-4 mt-4"
          >
            <div className="flex flex-col items-start space-x-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option-one" id="option-one" />
                <Label htmlFor="option-one">Within</Label>
              </div>
              <div>
                <Slider
                  range
                  min={0}
                  max={500}
                  value={mile}
                  className="w-full"
                  onChange={handleSliderChange}
                />
                <div className="flex gap-2 items-center justify-between mt-4">
                  <span className="text-sm text-blue-600 font-semibold  px-8 py-2 border border-black rounded-[6px]">
                    {mile[0]} miles
                  </span>
                  <span className="mx-2">to</span>
                  <span className="text-sm text-blue-600  font-semibold  px-8 py-2 border border-black rounded-[6px]">
                    {mile[1]} miles
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option-two" id="option-two" />
              <Label htmlFor="option-two">UK Only</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option-three" id="option-three" />
              <Label htmlFor="option-three">European Union</Label>
            </div>
          </RadioGroup>

          {/* <div className="flex flex-col gap-4 pt-2 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <label htmlFor="zip">Zip-Code</label>
                <input
                  {...register("location.zipCode")}
                  type="text"
                  id="zip"
                  className="w-full border border-[#BABABA] bg-[#DFDFDF] rounded-[8px] outline-none p-3.5"
                  placeholder="Zip-Code"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label htmlFor="radius">Radius</label>
                <div className="px-3.5 border w-full border-[#BABABA] bg-[#DFDFDF] rounded-[8px]">
                  <select
                    {...register("location.radius")}
                    id="radius"
                    className=" outline-none py-3.5 bg-[#DFDFDF] w-full"
                  >
                    <option value="">None</option>
                    <option value="5">5 miles</option>
                    <option value="10">10 miles</option>
                    <option value="25">25 miles</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label htmlFor="country">Country</label>
              <div className="px-3.5 border w-full border-[#BABABA] bg-[#DFDFDF] rounded-[8px]">
                <select
                  {...register("location.country")}
                  id="country"
                  className=" outline-none bg-[#DFDFDF] py-3.5 w-full"
                >
                  <option value="">Optional</option>
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="FR">France</option>
                  <option value="DE">Germany</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label htmlFor="state">Federal State</label>
              <div className="px-3.5 border w-full border-[#BABABA] bg-[#DFDFDF] rounded-[8px]">
                <select
                  {...register("location.state")}
                  id="state"
                  className=" outline-none bg-[#DFDFDF] py-3.5 w-full"
                >
                  <option value="">Federal State</option>
                  <option value="CA">California</option>
                  <option value="NY">New York</option>
                  <option value="TX">Texas</option>
                </select>
              </div>
            </div>
          </div> */}
        </div>
      </div>

      {/* Dynamic Filter Sections */}
      {filterSections.map((section) => (
        <FilterSection
          key={section.title}
          title={section.title}
          items={section.items}
          control={control}
        />
      ))}

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-black text-white px-4 py-2 rounded-xl w-fit self-end mt-4"
      >
        Apply Filters
      </button>
    </form>
  );
};

export default FilterHorse;
