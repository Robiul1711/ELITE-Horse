import React from "react";
import BasicInformation from "./BasicInformation";
import HorseDetails from "./HorseDetails";

import Pedigree from "./Pedigree";
import MediaUpload from "./MediaUpload";
import Descriptions from "./Description";
import Document from "./Document";
import { useForm, useFormContext } from "react-hook-form";

const AllForm = () => {
    const {watch} =useFormContext()
    console.log(watch())
  return (
    <div className=" flex flex-col gap-6 mt-8">
      <BasicInformation />
      <HorseDetails/>
      <Descriptions/>
      <Pedigree/>
      <MediaUpload/>
      <Document/>
    
    </div>
  );
};

export default AllForm;
