import React from "react";
import { Title18, Title20, Title24, Title30 } from "../common/Title";
import { GoogleMap, LoadScript } from "@react-google-maps/api";
import sellerLogo from "@/assets/images/sellerLogo.png";
import { Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
const LocationSection = () => {
  const containerStyle = {
    width: "100%",
    height: "400px",
  };

  const center = {
    lat: 37.7749, // latitude
    lng: -122.4194, // longitude
  };
  return (
    <div className="space-y-6">
      <Title30>Location</Title30>
      <div className="flex items-center justify-between w-full gap-6">
        <div className="w-[65%] " >
          <LoadScript googleMapsApiKey="YOUR_API_KEY_HERE" >
            <GoogleMap 
          
              mapContainerStyle={containerStyle}
              center={center}
              zoom={10}
            >
              {/* You can put markers or other components here */}
            </GoogleMap>
          </LoadScript>
        </div>
        <div className="w-[35%] bg-[#DFDFDF] flex flex-col items-center justify-center py-8 rounded-3xl space-y-5">
          <img src={sellerLogo} alt="" />
          <div className="flex flex-col items-center gap-2">
            <Title24>Company Name</Title24>
            <Title18>James Smith</Title18>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Title20 className="flex items-center gap-2"><Phone/> 123-456-789</Title20>
            <Title20 className="flex items-center gap-2"><Mail/> Smithmrs@gmail.com</Title20>
            <Link to={"/profile"} className="underline text-primary font-medium text-[20px]"> View Professional Profile</Link>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationSection;
