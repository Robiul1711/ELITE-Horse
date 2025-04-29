import React from "react";
import CommonInputWrapper from "../common/CommonInputWrapper";
import { useFormContext, Controller } from "react-hook-form";
import { Select } from "antd";

const BasicInformation = () => {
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
        Basic Information
      </p>
      <div className="flex flex-col gap-4 sm:gap-6 w-full">
        {/* First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full">
          <CommonInputWrapper
            label="Title of the Ad"
            type="text"
            register={register}
            register_as="title_add"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="Title of the Ad:"
          />

          <CommonInputWrapper
            label="What type of listing is this?"
            type="select"
            register={register}
            register_as="listing"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="Category"
            options={listingOptions}
            setValue={setValue}
          />

          {/* Price Field with Currency Selector */}
          <div className="flex flex-col gap-2 sm:gap-3">
            <div className="w-full flex items-center sm:items-end gap-2 sm:gap-3 justify-between">
              <label className="text-primary text-base sm:text-lg md:text-[20px] font-medium">
                Price
              </label>
              <div className="flex items-center gap-2">
                <span className="text-sm whitespace-nowrap">Negotiable</span>
                <input type="checkbox" {...register("isPriceNegotiable")} />
              </div>
            </div>

            <Controller
              name="price"
              control={control}
              rules={{
                required: "Price is required",
                validate: (value) => !isNaN(value) || "Price must be a number",
              }}
              render={({ field }) => (
                <div className="px-3 sm:px-4 md:px-6 py-2 sm:py-[8px] md:py-[10px] rounded-lg md:rounded-[12px] flex items-center gap-2 border-[1px] border-[#BABABA] bg-[#DFDFDF]">
                  <input
                    {...field}
                    className="w-[70%] bg-transparent border-none outline-none text-sm sm:text-base"
                    placeholder="Price"
                    type="number"
                    onChange={(e) => {
                      field.onChange(e.target.value);
                      trigger("price");
                    }}
                  />
                  <Controller
                    name="currency"
                    control={control}
                    rules={{ required: "Currency is required" }}
                    render={({ field: currencyField }) => (
                      <Select
                        {...currencyField}
                        placeholder="Currency"
                        className="w-[30%] text-sm sm:text-base custom-select"
                        options={currencyOptions}
                        onChange={(value) => {
                          currencyField.onChange(value);
                          trigger("currency");
                        }}
                      />
                    )}
                  />
                </div>
              )}
            />

            {(errors.price || errors.currency) && (
              <div className="flex items-center gap-2">
                {errors.price && (
                  <p className="text-red-500 text-xs sm:text-sm">
                    {errors.price.message}
                  </p>
                )}
                {errors.currency && (
                  <p className="text-red-500 text-xs sm:text-sm">
                    {errors.currency.message}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <CommonInputWrapper
            label="Name"
            type="text"
            register={register}
            register_as="name"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="Name"
          />

          <CommonInputWrapper
            type="email"
            label="E-mail"
            register_as="email"
            register={register}
            validationRules={{
              required: "E-mail is required",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                message: "Email is required",
              },
            }}
            placeholder="Enter your Email"
            errors={errors}
          />

          <CommonInputWrapper
            label="Phone Number"
            type="number"
            register={register}
            register_as={"phone"}
            errors={errors}
            validationRules={{
              required: "Phone number is Required",
            }}
            placeholder="Phone Number"
          />
        </div>

        {/* Third Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <CommonInputWrapper
            label="Location"
            type="text"
            register={register}
            register_as="location"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="Location"
          />

          <CommonInputWrapper
            label="City"
            type="text"
            register={register}
            register_as="city"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="City"
          />

          <CommonInputWrapper
            label="Country"
            type="select"
            register={register}
            register_as={"country"}
            setValue={setValue}
            errors={errors}
            validationRules={{
              required: "Phone number is Required",
            }}
            placeholder="Country"
            options={listingOptions}
          />
        </div>
      </div>
    </div>
  );
};

export default BasicInformation;