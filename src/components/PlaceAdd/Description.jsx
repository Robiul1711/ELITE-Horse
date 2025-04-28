import React from "react";
import CommonInputWrapper from "../common/CommonInputWrapper";
import { useFormContext, Controller } from "react-hook-form";
import { Select } from "antd";

const Descriptions = () => {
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
      <div className="flex flex-col gap-4 sm:gap-6 w-full">
        <div className="w-full">
          <CommonInputWrapper
            label="Description"
            type="textarea"
            register={register}
            register_as="description"
            validationRules={{
              required: "This field is required",
              minLength: {
                value: 12,
                message: "Please enter at least 12 characters",
              },
            }}
            errors={errors}
            placeholder="Example: Desperado is a calm, professional horse trained in dressage. He has competed at Intermediate level and is perfect for an experienced rider looking to advance to Grand Prix competitions"
            // Add these props to your CommonInputWrapper if it supports them
            inputClassName="min-h-[120px] sm:min-h-[150px] text-sm sm:text-base"
            labelClassName="text-base sm:text-lg md:text-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default Descriptions;