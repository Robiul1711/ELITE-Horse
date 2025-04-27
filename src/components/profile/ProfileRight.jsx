import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaBookmark , FaRegBookmark} from "react-icons/fa6";
import toast, { Toaster } from "react-hot-toast";
import { Phone } from 'lucide-react';
import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { ImWhatsapp } from "react-icons/im";
const ProfileRight = () => {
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
    <div className="flex flex-col gap-10 max-w-[530px] w-full">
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
  )
}

export default ProfileRight