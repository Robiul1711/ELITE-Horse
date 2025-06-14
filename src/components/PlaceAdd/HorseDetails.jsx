import React, { useEffect, useState } from "react";
import CommonInputWrapper from "../common/CommonInputWrapper";
import { useFormContext, Controller } from "react-hook-form";
import { Select, TreeSelect, DatePicker, Space } from "antd";

import {
  breedoption,
  categories,
  colordata,
  complitionLabelOptions,
  disciplineoptions,
  DressageData,
  facilitis,
  payload,
  sexoptions,
  showJumpingoptions,
  treeData,
  weight,
} from "@/lib/data";
import { useValue } from "@/hooks/useValue";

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
  const [value, setValues] = useState();
  const { chooseOption } = useValue();
  console.log(chooseOption);
  const onChange = (newValue) => {
    setValues(newValue);
    setValue("height", newValue, { shouldValidate: true });
  };
  const onPopupScroll = (e) => {
    console.log("onPopupScroll", e);
  };

  const onChangeDate = (date, dateString) => {
    console.log(date, dateString);
  };

  const compititionOption =
    watch("discipline") === "Dressage"
      ? DressageData(watch)
      : watch("discipline") === "Showjumping"
      ? showJumpingoptions
      : complitionLabelOptions;

  const [isPOA, setIsPOA] = useState(false);

  useEffect(() => {
    setValue("offerValue", isPOA); // set the form value on checkbox toggle
    if (isPOA) {
      setValue("price", "");
    }
  }, [isPOA, setValue]);

  console.log(watch());

  return (
    <div className="px-4 sm:px-6 md:px-[30px] py-4 sm:py-6 border-[1px] border-[#BABABA] rounded-lg md:rounded-[16px] flex flex-col gap-4 sm:gap-6 w-full">
      <p className="text-xl sm:text-2xl md:text-[26px] text-primary font-medium">
        Horse Details
      </p>
      <div className="flex flex-col gap-4 sm:gap-6 w-full">
        {/* First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full">
          <div className="flex flex-col gap-5 w-full">
            <div className="flex items-center gap-3 w-full justify-between">
              <label className="md:text-[20px] text-base font-medium text-primary">
                Price
              </label>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isPOA}
                  onChange={() => setIsPOA((prev) => !prev)}
                />
                <label className="text-[#999] text-base font-normal">
                  Offer a POA?
                </label>
              </div>
            </div>

            <div className="w-full px-6 py-3 rounded-[12px] flex items-center border-[1px] border-[#BaBABA] bg-[#DFDFDF]">
              <input
                {...register("price", {
                  required: !isPOA && "This field required",
                })}
                className="w-full text-sm border-none placeholder-primary outline-none bg-transparent text-primary"
                placeholder="Enter price"
                disabled={isPOA}
              />
            </div>

            {errors.price && (
              <p className="text-red-500 text-sm">{errors.price.message}</p>
            )}
          </div>
          {chooseOption === "Horses" && (
            <CommonInputWrapper
              type="select"
              register={register}
              register_as="category"
              validationRules={{
                required: "This field is required",
              }}
              setValue={setValue}
              label="Category"
              options={categories}
              placeholder="Categories"
              errors={errors}
            />
          )}
          {chooseOption === "Youngstock" && (
            <CommonInputWrapper
              type="text"
              register={register}
              register_as="category"
              setValue={setValue}
              label="Category"
              value={` Foals and Youngstock (Foals to 2 Year Old)`}
              disabled={true}
            />
          )}
          {chooseOption === "Horseboxes" && (
            <CommonInputWrapper
              type="text"
              register={register}
              register_as="category"
              setValue={setValue}
              label="Category"
              value={`Horsebox`}
              disabled={true}
            />
          )}

          {chooseOption === "Horses" && (
            <CommonInputWrapper
              type="number"
              label="Age"
              register={register}
              register_as="age"
              placeholder="Enter Age"
              validationRules={{
                required: "This field is required",
              }}
              errors={errors}
            />
          )}
          {(chooseOption === "Youngstock" || chooseOption === "Horseboxes") && (
            <div className="flex flex-col gap-5">
              <label className="md:text-[20px] text-base font-medium text-primary">
                {chooseOption === "Horseboxes"
                  ? "Year of Manufacture"
                  : "Year of Birth"}
              </label>

              <div className="px-6 py-2 bg-[#DFDFDF] rounded-[12px] border-[1px] border-[#BABABA]">
                <DatePicker
                  style={{
                    border: "none",
                    background: "transparent",
                    width: "100%",
                    boxShadow: "none",
                  }}
                  className="custom_picker placeholder:text-gray-400"
                  placeholder="Select Date"
                  onChange={onChangeDate}
                />
              </div>
            </div>
          )}
        </div>

        {/* Second Row */}
        {(chooseOption === "Horses" || chooseOption === "Youngstock") && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className=" flex flex-col gap-5">
              <label className="md:text-[20px] text-base font-medium text-primary]">
                {chooseOption === "Youngstock"
                  ? "Expected Mature Height:"
                  : "Height"}
              </label>
              <div className=" w-full  px-6 py-2 rounded-[12px] flex items-center  border-[1px] border-[#BABABA] bg-[#DFDFDF]">
                <Controller
                  name="height"
                  control={control} // Make sure to pass the control prop from useFormContext
                  rules={{ required: "This field is required" }} // Add validation rules here
                  render={({ field, fieldState: { error } }) => (
                    <div className="flex flex-col gap-1 w-full">
                      <TreeSelect
                        {...field}
                        showSearch
                        style={{ width: "100%" }}
                        value={field.value}
                        styles={{
                          popup: { root: { maxHeight: 400, overflow: "auto" } },
                        }}
                        placeholder="Height"
                        allowClear
                        onChange={(value) => {
                          field.onChange(value); // Update form value
                          trigger("height"); // Trigger validation
                        }}
                        treeData={treeData}
                        onPopupScroll={onPopupScroll}
                        className="custom-select"
                        status={error ? "error" : ""} // Show error status in Ant Design
                      />
                    </div>
                  )}
                />
              </div>
              {errors.height && (
                <p className="text-red-500 text-sm">{errors.height.message}</p>
              )}
            </div>
            <CommonInputWrapper
              type="select"
              label="Color"
              placeholder="Color Choose"
              register={register}
              register_as="color"
              validationRules={{ required: "This field is required" }}
              errors={errors}
              setValue={setValue}
              options={colordata}
            />
            <CommonInputWrapper
              type="select"
              label="Sex"
              placeholder="Choose"
              register={register}
              register_as="sex"
              validationRules={{ required: "This field is required" }}
              errors={errors}
              setValue={setValue}
              options={sexoptions}
            />
          </div>
        )}

        {/* second row */}

        {chooseOption === "Horseboxes" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <CommonInputWrapper
              type="text"
              label="Manufacturer"
              placeholder="Type"
              register={register}
              register_as="manufacturer"
              validationRules={{ required: "This field is required" }}
              errors={errors}
            />
            <CommonInputWrapper
              type="text"
              label="Model"
              placeholder="Type"
              register={register}
              register_as="model"
              validationRules={{ required: "This field is required" }}
              errors={errors}
            />
            <CommonInputWrapper
              type="text"
              label="Mileage"
              placeholder="Type"
              register={register}
              register_as="mileage"
              validationRules={{ required: "This field is required" }}
              errors={errors}
            />
          </div>
        )}

        {/* third row */}

        {(chooseOption === "Horses" || chooseOption === "Youngstock") && (
          <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <CommonInputWrapper
              type="select"
              label="Breed"
              placeholder="Breed Choose"
              register={register}
              register_as="breed"
              validationRules={{ required: "This field is required" }}
              errors={errors}
              setValue={setValue}
              options={breedoption}
            />

            <CommonInputWrapper
              type="select"
              label="Discipline"
              register={register}
              register_as="discipline"
              validationRules={{ required: "This field is required" }}
              errors={errors}
              setValue={setValue}
              options={disciplineoptions}
              placeholder="Choose"
            />

            {chooseOption === "Horses" && (
              <CommonInputWrapper
                type="select"
                label="Competition/training Level"
                register={register}
                register_as="competition"
                validationRules={{ required: "This field is required" }}
                errors={errors}
                setValue={setValue}
                options={watch("discipline") ? compititionOption : []}
                placeholder="Choose"
                showLabel="isCompeted"
                label2="Competed FEI?"
              />
            )}
          </div>
        )}

        {chooseOption === "Horseboxes" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <CommonInputWrapper
              type="select"
              label="Weight"
              placeholder="horse Weight"
              register={register}
              register_as="weight"
              validationRules={{ required: "This field is required" }}
              errors={errors}
              setValue={setValue}
              options={weight}
            />
            <CommonInputWrapper
              type="select"
              label="Payload"
              placeholder="Choose"
              register={register}
              register_as="payload"
              validationRules={{ required: "This field is required" }}
              errors={errors}
              setValue={setValue}
              options={payload}
            />
            <CommonInputWrapper
              type="text"
              label="Sleeps"
              placeholder="type"
              register={register}
              register_as="sleeps"
              validationRules={{ required: "This field is required" }}
              errors={errors}
            />
          </div>
        )}

        {chooseOption === "Horseboxes" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <CommonInputWrapper
              type="select"
              label="Facilities"
              placeholder="Choose"
              register={register}
              register_as="facilities"
              validationRules={{ required: "This field is required" }}
              errors={errors}
              setValue={setValue}
              options={facilitis}
            />
            <CommonInputWrapper
              type="text"
              label="Number of stalls"
              placeholder="type"
              register={register}
              register_as="number_of_stalls"
              validationRules={{ required: "This field is required" }}
              errors={errors}
            />
            <CommonInputWrapper
              type="select"
              label="Color"
              placeholder="Color Choose"
              register={register}
              register_as="color"
              validationRules={{ required: "This field is required" }}
              errors={errors}
              setValue={setValue}
              options={colordata}
            />
          </div>
        )}

        {chooseOption === "Horses" && (
          <div className=" flex flex-col ">
            <label className="md:text-[20px] text-base font-medium text-primary">
              Link to competition record
            </label>
            <CommonInputWrapper
              type="text"
              register={register}
              register_as="link1"
              placeholder="Link1"
            />
            <CommonInputWrapper
              type="text"
              register={register}
              register_as="link2"
              placeholder="Link2"
            />
            <CommonInputWrapper
              type="text"
              register={register}
              register_as="link3"
              placeholder="Link3"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default HorseDetails;
