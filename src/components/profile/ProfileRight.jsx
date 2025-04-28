import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import { FaBookmark, FaRegBookmark, FaTwitter, FaFacebookF, FaInstagram } from "react-icons/fa6";
import { ImWhatsapp } from "react-icons/im";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";

const ProfileRight = () => {
  const [showNumber, setShowNumber] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const phoneNumber = '01778571951';

  const handleCallButtonClick = () => {
    if (showNumber) {
      window.location.href = `tel:${phoneNumber}`;
    } else {
      setShowNumber(true);
    }
  };

  const handleBookmark = () => {
    setIsBookmarked(prev => {
      const newState = !prev;
      if (newState) {
        toast.success('Saved successfully!');
      } else {
        toast.error('Removed from saved!');
      }
      return newState;
    });
  };

  return (
    <div className="flex flex-col gap-4 md:gap-6 lg:gap-8 w-full max-w-[530px]">
      <Toaster position="top-center" />
      
      {/* Call and Save Buttons */}
      <div className="flex flex-col xs:flex-row gap-3 xs:gap-4 w-full">
        <button
          className="w-full py-2.5 xs:py-3 px-4 rounded-full bg-primary text-white text-sm xs:text-base sm:text-lg flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors duration-200"
          onClick={handleCallButtonClick}
        >
          <Phone className="w-5 h-5" />
          {showNumber ? (
            <span className="truncate">{phoneNumber}</span>
          ) : (
            'Make a Call'
          )}
        </button>

        <button
          onClick={handleBookmark}
          className="w-full py-2.5 xs:py-3 px-4 rounded-full text-primary border-2 border-primary text-sm xs:text-base sm:text-lg flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-colors duration-200"
        >
          {isBookmarked ? (
            <FaBookmark className="w-5 h-5" />
          ) : (
            <FaRegBookmark className="w-5 h-5" />
          )}
          <span>Save for later</span>
        </button>
      </div>

      {/* Social Media Sharing */}
      <div className="px-4 py-4 sm:px-6 sm:py-5 bg-gray-100 rounded-2xl lg:rounded-3xl">
        <h3 className="text-primary text-base xs:text-lg sm:text-xl lg:text-2xl font-semibold pb-3 sm:pb-4 text-center border-b border-gray-300">
          Share your ads on social media
        </h3>

        <div className="grid grid-cols-2 xs:grid-cols-4 sm:flex flex-wrap items-center justify-between gap-4 sm:gap-6 mt-5 sm:mt-6">
          {[
            { label: "Twitter", icon: <FaTwitter /> },
            { label: "Facebook", icon: <FaFacebookF /> },
            { label: "Instagram", icon: <FaInstagram /> },
            { label: "Whatsapp", icon: <ImWhatsapp /> },
          ].map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-2 w-full sm:w-auto">
              <button
                className="bg-black text-white p-2.5 rounded-full border-2 border-primary hover:bg-white hover:text-black transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                aria-label={`Share on ${item.label}`}
              >
                {React.cloneElement(item.icon, {
                  className: "w-5 h-5 sm:w-6 sm:h-6"
                })}
              </button>
              <span className="text-primary text-xs xs:text-sm sm:text-base font-medium text-center">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileRight;
