import React from "react";
import CommonInputWrapper from "../common/CommonInputWrapper";
import { useFormContext } from "react-hook-form";

const BusinessInformation = () => {
  const {
    register,
    control,
    setValue,
    formState: { errors },
    watch,
  } = useFormContext();
  const locations = [
    { id: 1, label: "Garmen", value: "Garmen" },
    { id: 2, label: "Netharland", value: "Netharland" },
    { id: 3, label: "United Kingdom", value: "UK" },
    { id: 3, label: "United State", value: "US" },
  ];
  return (
    <div className="px-4 sm:px-6 md:px-[30px] py-4 sm:py-6 border-[1px] border-[#BABABA] rounded-lg md:rounded-[16px] flex flex-col gap-4 sm:gap-6 w-full">
      <p className="text-xl sm:text-2xl md:text-[26px] text-primary font-medium">
        Business Information
      </p>

      <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <CommonInputWrapper
          type="text"
          label="First Name"
          register_as="first_name"
          register={register}
          placeholder="First Name"
          validationRules={{
            required: "This field is required",
          }}
          errors={errors}
        />
        <CommonInputWrapper
          type="text"
          label="Last Name"
          register_as="last_name"
          register={register}
          placeholder="Last Name"
          validationRules={{
            required: "This field is required",
          }}
          errors={errors}
        />
        <CommonInputWrapper
          type="text"
          label="Business Name"
          register_as="business_name"
          register={register}
          placeholder="Business Name"
          validationRules={{
            required: "This field is required",
          }}
          errors={errors}
        />
      </div>
      <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <CommonInputWrapper
          type="text"
          label="Desired username/account name:"
          register_as="username"
          register={register}
          placeholder="User Name"
          validationRules={{
            required: "This field is required",
          }}
          errors={errors}
        />
        <CommonInputWrapper
          type="text"
          label="Website"
          register_as="website"
          register={register}
          placeholder="Website Link"
          validationRules={{
            required: "This field is required",
          }}
          errors={errors}
        />
        <CommonInputWrapper
          type="number"
          label="Company registration number:"
          register_as="registration_name"
          register={register}
          placeholder="xxxxxxxxxxxxx"
          validationRules={{
            required: "This field is required",
          }}
          errors={errors}
        />
      </div>
      <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <CommonInputWrapper
          type="number"
          label="VAT number:"
          register_as="vat_number"
          register={register}
          placeholder="xxxxx"
          validationRules={{
            required: "This field is required",
          }}
          errors={errors}
        />
        <CommonInputWrapper
          type="text"
          label="Website"
          register_as="website"
          register={register}
          placeholder="Website Link"
          validationRules={{
            required: "This field is required",
          }}
          errors={errors}
        />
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
      </div>

      <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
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
      </div>

      <div className=" flex flex-col ">
        <label className="md:text-[20px] text-base font-medium text-primary">
          Business Address
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <CommonInputWrapper
            type="text"
            register={register}
            register_as="business_location"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="Location"
          />

          <CommonInputWrapper
            type="text"
            register={register}
            register_as="business_lcity"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
            placeholder="City"
          />

          <CommonInputWrapper
            type="select"
            register={register}
            register_as={"business_lcountry"}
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

      <CommonInputWrapper
        type="textarea"
        label="Short business description or bio"
        placeholder="Write here..."
        register={register}
        register_as="bio"
        validationRules={{required:"This field is required"}}
        errors={errors}
      />
    </div>
  );
};

export default BusinessInformation;
