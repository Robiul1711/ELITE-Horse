import React, { useState } from "react";
import { Title48 } from "../common/Title";
import LocationBlackIcon from "../common/icons/LocationBlackIcon";
import { Bookmark, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { FaBookmark , FaRegBookmark} from "react-icons/fa6";
import toast, { Toaster } from "react-hot-toast";
import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { ImWhatsapp } from "react-icons/im";
const RightDetails = () => {
  const [showNumber, setShowNumber] = useState(false);
  const phoneNumber = '01778571951'; // Replace with actual number

  const handleCallButtonClick = () => {
    if (showNumber) {
      window.location.href = `tel:${phoneNumber}`;
    } else {
      setShowNumber(true);
    }
  };

  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleBookmark = () => {
    setIsBookmarked((prev) => {
      const newState = !prev;
  
      // Only trigger notification after the state update
      if (newState) {
        toast.success('Saved successfully!');
      } else {
        toast.error('Removed from saved!');
      }
  
      // Return the new state
      return newState;
    });
  };
  
  return (
    <div className="flex flex-col gap-10 max-w-[530px] w-full">

      {/* Top Info */}
      <div className="space-y-1.5">
        <p className="text-secondary text-xl">
          Ad ID: <span className="text-primary">35365365</span>
        </p>
        <Title48>Desperado – Elite Dressage Gelding, 8 Years Old</Title48>
        <p className="flex items-center gap-1.5 p-5 rounded-3xl bg-[#DFDFDF]">
          <LocationBlackIcon />
          <span className="text-primary text-xl">
            Wichita Falls 76305, United States
          </span>
        </p>
      </div>

      {/* Table Section */}
      <div className="overflow-hidden">
        <table className="w-full table-fixed border border-gray-200 text-left text-gray-600">
          <tbody>
            {[
              ["Price", "£45,000"],
              ["Category", "For Sale"],
              ["Age", "8 Years Old"],
              ["Breed", "Dutch Warmblood"],
              ["Discipline", "Dressage"],
              ["Training Level", "Advanced"],
              [
                "Competition Record",
                "https://britishdressage.online/horse_results/296065",
              ],
              [
                "Training Level",
                "https://data.fei.org/Horse/Performance.aspx?p=D1FA48D7402B441EFEFD6F162F8FF841",
              ],
            ].map(([label, value], index) => (
              <tr key={index} className="border-t border-gray-200">
                <td className="py-3 px-4 font-medium border-r border-gray-200 w-[40%] break-words">
                  {label}
                </td>
                <td className="py-3 px-4 text-black break-words">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* You can continue other sections here */}
      <div className="flex flex-col gap-6">
        <button className="py-3 px-6 rounded-full bg-primary text-white text-xl flex items-center justify-center gap-2"
        onClick={handleCallButtonClick}
        >
          <Phone />
          {showNumber ? phoneNumber : 'Make a Call'}
        </button>
        <button onClick={handleBookmark} className="py-3 px-6 rounded-full  text-primary border border-primary text-xl flex items-center justify-center gap-2">
          {isBookmarked ? (
            <FaBookmark />
          ) : (
            <FaRegBookmark />
          )}
    
          Save for later
        </button>
      </div>
      <div className="px-7 py-6 bg-[#DFDFDF] rounded-3xl">
  <p className="text-primary text-xl font-medium pb-4 text-center border-b border-gray-600">
    Share your ads on social media
  </p>
  <div className="flex items-center justify-between flex-wrap">
    {[
      { label: "Twitter", icon:<FaTwitter /> },
      { label: "Instagram", icon: <FaFacebookF /> },
      { label: "Facebook", icon: <FaInstagram /> },
      { label: "Whatsapp", icon: <ImWhatsapp /> },
    ].map((item, index) => (
      <Link key={index} className="text-primary text-lg mt-10 flex flex-col items-center gap-2 ">
      <button className="bg-black text-white p-2 rounded-full border-primary border hover:bg-white duration-300 hover:text-black">{item.icon}</button>  
        {item.label}
      </Link>
    ))}
  </div>
</div>
    </div>
  );
};

export default RightDetails;
