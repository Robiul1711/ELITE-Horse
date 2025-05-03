import { Title48 } from "@/components/common/Title";
import AddTabs from "@/components/PlaceAdd/AddTabs";
import AllForm from "@/components/PlaceAdd/AllForm";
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
    { id: 1, title: "1. Basic Information" },
    { id: 2, title: "2. Horse Details" },
    { id: 3, title: "3. Description" },
    { id: 4, title: "4. Pedigree" },
    { id: 5, title: "5. Media Upload" },
    { id: 6, title: "6. Document" },
  ];

  const methods = useForm({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      mediaFiles: Array(5).fill(null),
    },
  });

  const validateMediaFiles = (files) => {
    const hasAtLeastOneImage = files?.slice(0, 4).some((file) => file !== null);
    return hasAtLeastOneImage || "At least one image is required";
  };

  const onSubmit = (data) => {
    console.log(data);
  };

  const [step, setStep] = useState(1);

  const handleNext = () => {
    if (step < 7) {
      methods.trigger().then((isValid) => {
        if (isValid) {
          setStep((prev) => prev + 1);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="section-padding-x flex flex-col gap-[60px] mt-10">
      <Title48 className="text-center w-full">Create new ad now</Title48>

      <AddTabs step={step} tabs={tabs} />

      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col gap-10"
        >
          <div>
            {step === 1 && <BasicInformation />}
            {step === 2 && <HorseDetails />}
            {step === 3 && <Description />}
            {step === 4 && <Pedigree />}
            {step === 5 && (
              <>
                <MediaUpload />
                <input
                  type="hidden"
                  {...methods.register("mediaFiles", {
                    validate: validateMediaFiles,
                  })}
                />
              </>
            )}
            {step === 6 && <Document />}
            {step === 7 && <AllForm />}
          </div>

          <div className="flex w-full justify-end items-center gap-4">
            {step > 1 && (
              <button
                type="button"
                className="px-8 py-[10px] rounded-[100px] border-[1px] border-primary bg-[#F5F5F5] text-primary text-[20px] font-medium"
                onClick={handlePrev}
              >
                Back
              </button>
            )}
            <button
              type={step === 7 ? "submit" : "button"}
              className="px-8 py-[10px] rounded-[100px] bg-primary text-[#FFF] text-[20px] font-medium"
              onClick={handleNext}
            >
              {step === 7 ? "Submit" : "Next"}
            </button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default PlaceAdd;
