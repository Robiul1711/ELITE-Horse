import CommonInputWrapper from "@/components/common/CommonInputWrapper";
import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
const PaymentForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = (data) => {
    toast.success("Payment completed successfully.");

    console.log(data);
    navigate("/place-add");
  };
  return (
    <div className=" py-[30px]  flex flex-col gap-[30px]">
      <div className="  pb-[30px] text-center border-b-[1px] border-[#999]">
        <p className="text-[36px] font-medium text-[#111]">Confirm Payment</p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className=" px-6 flex flex-col gap-6"
      >
        <CommonInputWrapper
          label="Card Number"
          placeholder="XXX XXXXXX XXX XXXXX"
          type="number"
          register_as="card_number"
          register={register}
          validationRules={{ required: "This field is required" }}
          errors={errors}
        />
        <CommonInputWrapper
          label="Card Holder Name"
          placeholder="Enter card holder name"
          type="text"
          register_as="holder_name"
          register={register}
          validationRules={{ required: "This field is required" }}
          errors={errors}
        />
        <CommonInputWrapper
          label="Voucher card"
          placeholder="Enter your code"
          type="number"
          register_as="code"
          register={register}
          validationRules={{ required: "This field is required" }}
          errors={errors}
        />

        <div className=" grid grid-cols-2 gap-6 w-full">
          <CommonInputWrapper
            label="CCV"
            placeholder="XXXX"
            type="number"
            register_as="ccv"
            register={register}
            validationRules={{ required: "This field is required" }}
            errors={errors}
          />
          <CommonInputWrapper
            label="Expire Date"
            placeholder="XX-XX-XXXX"
            type="text"
            register_as="expire_date"
            register={register}
            validationRules={{ required: "This field is required" }}
            errors={errors}
          />
        </div>

        <button
          type="submit"
          className=" w-full py-[10px] bg-primary px-6 text-center flex justify-center items-center rounded-[100px] text-white font-medium text-lg"
        >
          Proceed to Payment
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
