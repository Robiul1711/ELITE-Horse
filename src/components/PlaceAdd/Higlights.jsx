import React from "react";
import CommonInputWrapper from "../common/CommonInputWrapper";
import { useFormContext } from "react-hook-form";

const Higlights = () => {
  const {
    register,
    watch,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useFormContext();
  return (
    <div className="px-4 sm:px-6 md:px-[30px] py-4 sm:py-6 border-[1px] border-[#BABABA] rounded-lg md:rounded-[16px] flex flex-col gap-4 sm:gap-6 w-full">
      <p className="text-xl sm:text-2xl md:text-[26px] text-primary font-medium">
        Highlight
      </p>

      <div className=" flex flex-col ">
        <label className="md:text-[20px] text-base font-medium text-primary">
          add up to 3 standout selling points
        </label>

        <CommonInputWrapper
          type="text"
          placeholder="write here"
          register={register}
          register_as="highlight1"
          validationRules={{ required: "This field is required" }}
          errors={errors}
        />

        <CommonInputWrapper
          type="text"
          placeholder="write here"
          register={register}
          register_as="highlight2"
          validationRules={{ required: "This field is required" }}
          errors={errors}
        />
        <CommonInputWrapper
          type="text"
          placeholder="write here"
          register={register}
          register_as="highlight3"
          validationRules={{ required: "This field is required" }}
          errors={errors}
        />
      </div>
    </div>
  );
};

export default Higlights;
