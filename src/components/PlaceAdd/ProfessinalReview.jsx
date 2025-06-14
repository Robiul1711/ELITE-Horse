import React from "react";
import BusinessInformation from "./BusinessInformation";
import BasicInformation from "./BasicInformation";
import HorseDetails from "./HorseDetails";
import MediaUpload from "./MediaUpload";
import Higlights from "./Higlights";
import Descriptions from "./Description";
import Pedigree from "./Pedigree";
import { useFormContext } from "react-hook-form";

const ProfessinalReview = () => {
  const { watch } = useFormContext();
  console.log(watch());
  return (
    <div className=" flex flex-col gap-6 mt-8">
      <BasicInformation />
      <BusinessInformation />
      <HorseDetails />
      <MediaUpload />
      <Higlights />
      <Descriptions />
      <Pedigree />
    </div>
  );
};

export default ProfessinalReview;
