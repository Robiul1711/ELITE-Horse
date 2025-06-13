import { Title48 } from "@/components/common/Title";
import AddTabs from "@/components/PlaceAdd/AddTabs";
import AllForm from "@/components/PlaceAdd/AllForm";
import BasicInformation from "@/components/PlaceAdd/BasicInformation";
import Description from "@/components/PlaceAdd/Description";
import Document from "@/components/PlaceAdd/Document";
import HorseDetails from "@/components/PlaceAdd/HorseDetails";
import MediaUpload from "@/components/PlaceAdd/MediaUpload";
import Pedigree from "@/components/PlaceAdd/Pedigree";
import { useValue } from "@/hooks/useValue";
import React, { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import PrivateAdd from "./PrivateAdd";
import Professinal from "./Professinal";

const PlaceAdd = () => {
  const { cardOption, setCardOption } = useValue();

  let tabs = [{ id: 1, title: "1. Basic Information" }];

  if (cardOption === "professional") {
    tabs.push({ id: 2, title: "2. Business Option" });
    tabs.push({ id: 3, title: "3. Horse Details" });
    tabs.push({ id: 4, title: "4. Media Upload" });
    tabs.push({ id: 5, title: "5. Highlights" });
    tabs.push({ id: 6, title: "6. Description" });
    tabs.push({ id: 7, title: "7. Pedigree" });
  } else {
    tabs.push({ id: 2, title: "2. Horse Details" });
    tabs.push({ id: 3, title: "3. Media Upload" });
    tabs.push({ id: 4, title: "4. Highlights" });
    tabs.push({ id: 5, title: "5. Description" });
    tabs.push({ id: 6, title: "6. Pedigree" });
  }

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

  const [step, setStep] = useState(2);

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
    <div className="section-padding-x flex flex-col lg:gap-[60px] gap-6 my-10">
      <Title48 className="text-center w-full">Create new ad now</Title48>

      <AddTabs step={step} tabs={tabs} />

      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col lg:gap-10 gap-5"
        >

          {
            cardOption === "private" ?<PrivateAdd step={step} /> :<Professinal/>
          }
          <div className="flex w-full justify-end items-center gap-4">
            {step > 1 && (
              <button
                type="button"
                className="lg:px-8 px-4 lg:py-[10px] py-2 rounded-[100px] border-[1px] border-primary bg-[#F5F5F5] text-primary lg:text-[20px] text-base font-medium"
                onClick={handlePrev}
              >
                Back
              </button>
            )}
            <button
              type={step === 7 ? "submit" : "button"}
              className="lg:px-8 px-4 lg:py-[10px] py-2 rounded-[100px] bg-primary text-[#FFF] lg:text-[20px] text-base font-medium"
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
