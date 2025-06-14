import BasicInformation from "@/components/PlaceAdd/BasicInformation";
import BusinessInformation from "@/components/PlaceAdd/BusinessInformation";
import Descriptions from "@/components/PlaceAdd/Description";
import Higlights from "@/components/PlaceAdd/Higlights";
import HorseDetails from "@/components/PlaceAdd/HorseDetails";
import MediaUpload from "@/components/PlaceAdd/MediaUpload";
import Pedigree from "@/components/PlaceAdd/Pedigree";
import ProfessinalReview from "@/components/PlaceAdd/ProfessinalReview";

import React from "react";

const Professinal = ({ step }) => {
  return (
    <div className="">
      {step === 1 && <BasicInformation />}
      {step === 2 && <BusinessInformation />}
      {step === 3 && <HorseDetails />}
      {step === 4 && <MediaUpload />}
      {step === 5 && <Higlights />}
      {step === 6 && <Descriptions />}
      {step === 7 && <Pedigree />}
      {step === 8 && <ProfessinalReview />}
    </div>
  );
};

export default Professinal;
