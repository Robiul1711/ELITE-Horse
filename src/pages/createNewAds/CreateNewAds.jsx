import image from "@/assets/images/amico.png";
import { Title48 } from "@/components/common/Title";
import { ExclamIcons } from "@/lib/CustomIcons";
import { Link } from "react-router-dom";

const CreateNewAds = () => {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="flex flex-col items-center md:flex-row gap-5 px-4 xlg:w-3/4">
        <div className="md:w-1/2">
          <img src={image} alt="" />
        </div>

        <div className="md:w-1/2 space-y-5">
          <p className="text-2xl md:text-5xl font-semibold">
            Ads Submitted for Review!
          </p>
          <p className="text-xs md:text-lg">
            Thank you for providing your information! Our team is reviewing your
            details to ensure everything is in order. You will receive an email
            notification once your profile has been approved.
          </p>
          <div className="bg-[#dfdfdf] p-4 rounded gap-4 flex">
            <div className="w-4">
              <ExclamIcons />
            </div>
            <p className="text-xs md:text-lg">
              This process typically takes 1-2 business days. We appreciate your
              patience and look forward to having you on board!
            </p>
          </div>
          <Link to={`/`} className=" bg-primary w-[241px] block text-center   rounded-[100px] py-[10px] text-white font-medium text-[20px]">
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CreateNewAds;
