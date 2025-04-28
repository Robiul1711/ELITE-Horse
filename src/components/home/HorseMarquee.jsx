// import React from "react";
// import image1 from "@/assets/images/b1.png";
// import image2 from "@/assets/images/b2.png";
// import image3 from "@/assets/images/b3.png";
// import image4 from "@/assets/images/b4.png";
// import image5 from "@/assets/images/b5.png";
// import image6 from "@/assets/images/b1.png";
// import Marquee from "react-fast-marquee";

// const HorseMarquee = () => {
//   const brands = [
//     { id: 1, brand: image1 },
//     { id: 2, brand: image2 },
//     { id: 3, brand: image3 },
//     { id: 4, brand: image4 },
//     { id: 5, brand: image5 },
//     { id: 6, brand: image6 },
//   ];

//   return (
//     <Marquee className="py-10">
//       {brands.map((brand, index) => (
//         <div key={index} className=" mx-10 sm:mx-[50px] md:mx-[70px] lg:mx-[85px]">
//           <img src={brand?.brand} alt="brand" className="w-full size-10 h-auto block" />
//         </div>
//       ))}
//     </Marquee>
//   );
// };

// export default HorseMarquee;

import React from "react";
import Marquee from "react-fast-marquee";

const PromoTicker = () => {
  const messages = [
    "🎉 Use voucher code FIRST50 for 50% off!",
    "🚚 Free shipping on orders over $50",
    "🆕 New arrivals now in stock!",
    "💳 Secure checkout available",
    "📞 24/7 customer support",
  ];

  return (
    <Marquee className="py-8 bg-gray-100 text-lg font-medium text-black">
      {messages.map((msg, index) => (
        <span key={index} className="mx-10 whitespace-nowrap">
          {msg}
        </span>
      ))}
    </Marquee>
  );
};

export default PromoTicker;
