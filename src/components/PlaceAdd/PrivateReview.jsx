import React from "react";
import { useFormContext } from "react-hook-form";
import BasicInformation from "./BasicInformation";
import HorseDetails from "./HorseDetails";
import MediaUpload from "./MediaUpload";
import Higlights from "./Higlights";
import Pedigree from "./Pedigree";
import Descriptions from "./Description";


const PrivateReview = () => {
  const { watch } = useFormContext();
  console.log(watch());
  return (
    <div className=" flex flex-col gap-6 mt-8">
      <BasicInformation />
      <HorseDetails />
      <MediaUpload />
      <Higlights />
      <Descriptions/>
      <Pedigree />
    </div>
  );
};

export default PrivateReview;
