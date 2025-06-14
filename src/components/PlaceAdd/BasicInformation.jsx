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

  const locations = [
    { id: 1, label: "Garmen", value: "Garmen" },
    { id: 2, label: "Netharland", value: "Netharland" },
    { id: 3, label: "United Kingdom", value: "UK" },
    { id: 3, label: "United State", value: "US" },
  ];



  console.log(watch());

  return (
    <div className="px-4 sm:px-6 md:px-[30px] py-4 sm:py-6 border-[1px] border-[#BABABA] rounded-lg md:rounded-[16px] flex flex-col gap-4 sm:gap-6 w-full">
      <p className="text-xl sm:text-2xl md:text-[26px] text-primary font-medium">
        Basic Information
      </p>
      <div className="flex flex-col gap-4 sm:gap-6 w-full">
        {/* First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2  gap-4 sm:gap-6 w-full">
          <CommonInputWrapper
            label="First Name"
            type="text"
            register={register}
            register_as="first_name"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="First Name"
          />
          <CommonInputWrapper
            label="Last Name"
            type="text"
            register={register}
            register_as="last_name"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="Last Name"
          />
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <CommonInputWrapper
            label="Phone Number"
            type="number"
            showLabel="isPhoneVisible" // This is the field name in your form
            label2="Show Phone Number?"
            register={register}
            register_as="phone"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            control={control} // Pass the control from useForm
            placeholder="Phone Number"
          />

          <CommonInputWrapper
            type="email"
            label="E-mail"
            register_as="email"
            register={register}
             showLabel="isEmailVisible" // This is the field name in your form
            label2="Show email address?"
            control={control}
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
            label="Whatsapp"
            type="number"
            register={register}
            register_as={"whatsapp"}
            errors={errors}
            // validationRules={{
            //   required: "Phone number is Required",
            // }}
            placeholder="Whatsapp Number"
            showLabel="isWhatsappVisible"
            label2="Show WhatsApp number?"
            control={control}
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
              required: "This field is required",
            }}
            placeholder="Country"
            options={locations}
          />
        </div>
      </div>
    </div>
  );
};

export default BasicInformation;
