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
    <div className="px-[30px] py-6 border-[1px] border-[#BABABA] rounded-[16px] flex flex-col gap-[30px] w-full">
      <p className="text-[26px] text-primary font-medium">Basic Information</p>
      <div className="flex flex-col gap-6 w-full">
        <div className=" grid grid-cols-3 gap-6 w-full">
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
          <div className="flex flex-col gap-3 ">
            <div className="w-full flex items-end gap-3 justify-between">
              <label className="text-primary text-[20px] font-medium">
                Price
              </label>
              <input type="checkbox" {...register("isPriceNegotiable")} />
            </div>

            <Controller
              name="price"
              control={control}
              rules={{
                required: "Price is required",
                validate: (value) => !isNaN(value) || "Price must be a number",
              }}
              render={({ field }) => (
                <div className="px-6 py-[10px] rounded-[12px] flex items-center gap-2 border-[1px] border-[#BABABA] bg-[#DFDFDF]">
                  <input
                    {...field}
                    className="w-[70%] bg-transparent border-none outline-none"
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
                        placeholder="Select currency"
                        style={{ width: "30%" }}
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
              <div className=" flex items-center gap-2">
                {errors.price && (
                  <p className="text-red-500 text-sm">{errors.price.message}</p>
                )}
                {errors.currency && (
                  <p className="text-red-500 text-sm">
                    {errors.currency.message}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className=" grid grid-cols-3 gap-6">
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
        <div className=" grid grid-cols-3 gap-6">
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
