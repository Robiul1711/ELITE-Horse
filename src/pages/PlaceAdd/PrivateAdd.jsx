import BasicInformation from "@/components/PlaceAdd/BasicInformation";
import Descriptions from "@/components/PlaceAdd/Description";
import Higlights from "@/components/PlaceAdd/Higlights";
import HorseDetails from "@/components/PlaceAdd/HorseDetails";
import MediaUpload from "@/components/PlaceAdd/MediaUpload";
import Pedigree from "@/components/PlaceAdd/Pedigree";
import PrivateReview from "@/components/PlaceAdd/PrivateReview";

import React from "react";

const PrivateAdd = ({ step }) => {
  return (
    <div className="">
      {step === 1 && <BasicInformation />}
      {step === 2 && <HorseDetails />}
      {step === 3 && <MediaUpload />}
      {step === 4 && <Higlights />}
      {step === 5 && <Descriptions />}
      {step === 6 && <Pedigree />}
      {step === 7 && <PrivateReview />}
    </div>
  );
};

export default PrivateAdd;
