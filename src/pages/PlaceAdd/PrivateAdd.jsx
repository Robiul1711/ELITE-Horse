import AllForm from "@/components/PlaceAdd/AllForm";
import BasicInformation from "@/components/PlaceAdd/BasicInformation";
import Document from "@/components/PlaceAdd/Document";
import HorseDetails from "@/components/PlaceAdd/HorseDetails";
import Pedigree from "@/components/PlaceAdd/Pedigree";
import { Description } from "@radix-ui/react-dialog";
import React from "react";

const PrivateAdd = ({ step }) => {
  return (
    <div className="">
      {step === 1 && <BasicInformation />}
      {step === 2 && <HorseDetails />}
      {step === 3 && <Description />}
      {step === 4 && <Pedigree />}
      {step === 6 && <Document />}
      {step === 7 && <AllForm />}
    </div>
  );
};

export default PrivateAdd;
