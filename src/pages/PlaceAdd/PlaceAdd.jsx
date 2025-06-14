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
import React, { useState, useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import PrivateAdd from "./PrivateAdd";
import Professinal from "./Professinal";
import { useNavigate } from "react-router-dom";

const PlaceAdd = () => {
  const { cardOption, setCardOption, chooseOption, setChooseOption } =
    useValue();
  const [totalsteps, setTotalSteps] = useState(0);
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  // Calculate tabs based on cardOption
  const tabs = React.useMemo(() => {
    const baseTabs = [{ id: 1, title: "1. Basic Information" }];

    if (cardOption === "professional") {
      baseTabs.push(
        { id: 2, title: "2. Business Option" },
        { id: 3, title: "3. Horse Details" },
        { id: 4, title: "4. Media Upload" },
        { id: 5, title: "5. Highlights" },
        { id: 6, title: "6. Description" },
        { id: 7, title: "7. Pedigree" }
      );
    } else {
      baseTabs.push(
        { id: 2, title: "2. Horse Details" },
        { id: 3, title: "3. Media Upload" },
        { id: 4, title: "4. Highlights" },
        { id: 5, title: "5. Description" },
        { id: 6, title: "6. Pedigree" }
      );
    }

    return baseTabs;
  }, [cardOption]);

  // Calculate total steps when chooseOption or cardOption changes
  useEffect(() => {
    if (chooseOption === "Horses") {
      const allsteps = cardOption === "professional" ? 8 : 7;
      setTotalSteps(allsteps);
    } else {
      setCardOption("private");
      setTotalSteps(7);
    }
  }, [chooseOption, cardOption, setCardOption]);
  console.log(cardOption, totalsteps);

  const methods = useForm({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      photos: [],
      video: null,
      videoLink: "",
      document: null,
    },
  });

  const onSubmit = (data) => {
    console.log(data);
    console.log("Hi");
    navigate("/review");
  };

  const handleNext = () => {
    methods.trigger().then((isValid) => {
      if (isValid) {
        if (step < totalsteps) {
          setStep((prev) => prev + 1);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          // Only submit if we're on the last step and validation passed
          methods.handleSubmit(onSubmit)();
        }
      }
    });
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
          {cardOption === "private" ? (
            <PrivateAdd step={step} />
          ) : (
            <Professinal step={step} />
          )}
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
              type="button" // Always button, never submit
              className="lg:px-8 px-4 lg:py-[10px] py-2 rounded-[100px] bg-primary text-[#FFF] lg:text-[20px] text-base font-medium"
              onClick={handleNext}
            >
              {step === totalsteps ? "Submit" : "Next"}
            </button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default PlaceAdd;
