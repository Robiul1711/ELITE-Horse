import React from "react";
import CommonInputWrapper from "../common/CommonInputWrapper";
import { useFormContext, Controller } from "react-hook-form";
import { Select } from "antd";

const HorseDetails = () => {
  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    control,
    formState: { errors },
    watch,
  } = useFormContext();

  const listingOptions = [
    { id: 1, label: "Option 1", value: "option1" },
    { id: 2, label: "Option 2", value: "option2" },
    { id: 3, label: "Option 3", value: "option3" },
  ];

  const currencyOptions = [
    { id: 1, label: "USD", value: "USD" },
    { id: 2, label: "EUR", value: "EUR" },
    { id: 3, label: "GBP", value: "GBP" },
  ];

  const priceValue = watch("price");
  const currencyValue = watch("currency");

  return (
    <div className="px-4 sm:px-6 md:px-[30px] py-4 sm:py-6 border-[1px] border-[#BABABA] rounded-lg md:rounded-[16px] flex flex-col gap-4 sm:gap-6 w-full">
      <p className="text-xl sm:text-2xl md:text-[26px] text-primary font-medium">
        Horse Details
      </p>
      <div className="flex flex-col gap-4 sm:gap-6 w-full">
        {/* First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full">
          <CommonInputWrapper
            label="Breed"
            type="select"
            register={register}
            register_as="breed"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="Select Breed"
            options={listingOptions}
            setValue={setValue}
          />

          <CommonInputWrapper
            label="Age"
            type="number"
            register={register}
            register_as={"age"}
            errors={errors}
            validationRules={{
              required: "This field is Required",
            }}
            placeholder="Age"
          />

          <CommonInputWrapper
            label="Height"
            type="select"
            register={register}
            register_as="height"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="Select Height"
            options={listingOptions}
            setValue={setValue}
          />
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <CommonInputWrapper
            label="Gender"
            type="select"
            register={register}
            register_as="gender"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="Select Gender"
            options={listingOptions}
            setValue={setValue}
          />

          <CommonInputWrapper
            label="Discipline"
            type="select"
            register={register}
            register_as="descipline"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="Select Discipline"
            options={listingOptions}
            setValue={setValue}
          />

          <CommonInputWrapper
            label="Training Level"
            type="select"
            register={register}
            register_as="training_level"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="Select Training Level"
            options={listingOptions}
            setValue={setValue}
          />
        </div>
      </div>
    </div>
  );
};

export default HorseDetails;