import { Title48 } from "@/components/common/Title";
import AddTabs from "@/components/PlaceAdd/AddTabs";
import BasicInformation from "@/components/PlaceAdd/BasicInformation";
import Description from "@/components/PlaceAdd/Description";
import Document from "@/components/PlaceAdd/Document";
import HorseDetails from "@/components/PlaceAdd/HorseDetails";
import MediaUpload from "@/components/PlaceAdd/MediaUpload";
import Pedigree from "@/components/PlaceAdd/Pedigree";
import React, { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

const PlaceAdd = () => {
  const tabs = [
    {
      id: 1,
      title: "1. Basic Information",
    },
    {
      id: 2,
      title: "2. Horse Details",
    },
    {
      id: 3,
      title: "3. Description",
    },
    {
      id: 4,
      title: "3. Pedigree",
    },
    {
      id: 5,
      title: "3. Media Upload",
    },
    {
      id: 6,
      title: "3. Document",
    },
  ];
  const methods = useForm({
    mode: "onChange",
    reValidateMode: "onChange" // Also re-validate when fields change
  });;

  const onSubmit = (data) => {
    console.log(data);
  };

  function handleNext() {
    if (step < 6) {
      methods.trigger().then((isValid) => {
        if (isValid) {
          setStep((prev) => prev + 1);
        }
      });
    }
    window.scrollTo({
      top: 0,
      behavior: "smooth", // ensures smooth scroll
    });
  }
  const handlePrev = () => {
    setStep((prev) => prev - 1);

    // Smooth scroll to the top of the window
    window.scrollTo({
      top: 0,
      behavior: "smooth", // ensures smooth scroll
    });
  };

  const [step, setStep] = useState(1);
  return (
    <div className=" section-padding-x flex flex-col gap-[60px] mt-10">
      <Title48 className={`text-center w-full`}>Create new ad now</Title48>

      <div>
        <AddTabs step={step} tabs={tabs} />
      </div>

      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className=" flex flex-col gap-10"
        >
          <div>
            {step === 1 && <BasicInformation />}
            {step === 2 && <HorseDetails />}
            {step === 3 && <Description />}
            {step === 4 && <Pedigree />}
            {step === 5 && <MediaUpload />}
            {step === 6 && <Document />}
          </div>

          <div className=" flex w-full justify-end items-center gap-4">
            {step > 1 && (
              <button
                type="button"
                className=" px-8 py-[10px] rounded-[100px] border-[1px] border-primary bg-[#F5F5F5] text-primary text-[20px] font-medium flex justify-center items-center"
                onClick={handlePrev}
              >
                Back
              </button>
            )}
            <button
              type="button"
              className=" px-8 py-[10px] rounded-[100px] bg-primary  text-[#FFF] text-[20px] font-medium flex justify-center items-center"
              onClick={handleNext}
            >
              Next
            </button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default PlaceAdd;
