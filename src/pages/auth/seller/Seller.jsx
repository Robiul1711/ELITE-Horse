// import banner from "@/assets/images/authBanner.png";
// import { useState } from "react";
// import { useForm, Controller } from "react-hook-form";
// import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";
// import { Input, Button } from "antd";
// import toast from "react-hot-toast";
// import AuthNav from "@/shared/navbar/AuthNav";
// import { Link } from "react-router-dom";
// import { Title30 } from "@/components/common/Title";

// const Seller = () => {
//   const [selectedCard, setSelectedCard] = useState(null);
//   const {
//     control,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm();

//   const onSubmit = (data) => {
//     console.log(data);
//     if (data?.password !== data?.confirm_password) {
//       toast.error("Password does not match");
//       return;
//     }
//     reset();
//   };
//   return (
//     <div className="w-full relative overflow-hidden ">
//       <img
//         src={banner}
//         alt="Banner"
//         className="w-full h-[100vh] object-cover object-center"
//       />
//       <div className="absolute top-0 left-0 w-full">
//         <AuthNav />
//       </div>
//       <div className="absolute top-1/2 left-1/2   w-11/12 flex flex-col justify-center items-center -translate-x-1/2 -translate-y-1/2 px-2  rounded-3xl">
//         <div className="flex flex-col xmd:flex-row gap-4 xmd:w-[60%]">
//           {/* First Card */}
//           <div className="xmd:w-1/2 w-full bg-white rounded-3xl">
//             <div className="bg-gray-200 rounded-t-3xl flex items-center justify-between px-5 py-2">
//               <Title30 className="font-bold">Private Seller</Title30>
//               <label className="inline-flex items-center cursor-pointer">
//                 <input
//                   type="radio"
//                   name="seller" // Important: same 'name' attribute for radio behavior
//                   checked={selectedCard === "private1"}
//                   onChange={() => setSelectedCard("private1")}
//                   className="peer hidden"
//                 />
//                 <span className="w-5 h-5 rounded-full border-2 border-black flex items-center justify-center">
//                   <span
//                     className={`w-2.5 h-2.5 bg-black rounded-full ${
//                       selectedCard === "private1" ? "opacity-100" : "opacity-0"
//                     }`}
//                   ></span>
//                 </span>
//               </label>
//             </div>

//             <div className="p-5 flex flex-col gap-4 justify-center items-center text-gray-500">
//               <ul className="list-disc list-outside pl-5 text-start">
//                 <li>Maximise your selling price</li>
//                 <li>
//                   Advertise to over 10 million people each month—4x more than
//                   any other site*
//                 </li>
//                 <li>
//                   Your sale, your terms. Sell when you’re happy with the offer
//                 </li>
//               </ul>

//               <Link to={`/ads`} className="py-2 transition-all delay-100 duration-300 bg-black hover:bg-gray-400 text-white rounded-3xl w-fit px-5">
//                 Start and Advert
//               </Link>

//               <Link to={`/ads`}>See advertising prices →</Link>
//             </div>
//           </div>

//           {/* Second Card */}
//           <div className="xmd:w-1/2 w-full bg-white rounded-3xl">
//             <div className="bg-gray-200 rounded-t-3xl flex items-center justify-between px-5 py-2">
//               <Title30 className="font-bold">Professional Seller</Title30>
//               <label className="inline-flex items-center cursor-pointer">
//                 <input
//                   type="radio"
//                   name="seller" // same name for radio group
//                   checked={selectedCard === "private2"}
//                   onChange={() => setSelectedCard("private2")}
//                   className="peer hidden"
//                 />
//                 <span className="w-5 h-5 rounded-full border-2 border-black flex items-center justify-center">
//                   <span
//                     className={`w-2.5 h-2.5 bg-black rounded-full ${
//                       selectedCard === "private2" ? "opacity-100" : "opacity-0"
//                     }`}
//                   ></span>
//                 </span>
//               </label>
//             </div>

//             <div className="p-5 flex flex-col gap-4 justify-center items-center text-gray-500">
//               <ul className="list-disc list-outside pl-5 text-start">
//                 <li>Sell for free, with vehicle collection included</li>
//                 <li>
//                   Receive the best offer from thousands of trusted car dealers
//                 </li>
//                 <li>
//                   Sell your car quickly and conveniently, usually in 4 days
//                 </li>
//               </ul>

//               <button className="py-2 transition-all delay-100 duration-300 bg-black hover:bg-gray-400 text-white rounded-3xl w-fit px-5">
//                 Get dealer offers
//               </button>

//               <p>See advertising prices →</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Seller;
import banner from "@/assets/images/authBanner.png";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";
import { Input, Button } from "antd";
import toast from "react-hot-toast";
import AuthNav from "@/shared/navbar/AuthNav";
import { Link, useNavigate } from "react-router-dom";
import { Title30 } from "@/components/common/Title";
import { useValue } from "@/hooks/useValue";

const Seller = () => {
  const [selectedCard, setSelectedCard] = useState(null);
  const navigate = useNavigate();
  const { cardOption, setCardOption } = useValue();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    if (data?.password !== data?.confirm_password) {
      toast.error("Password does not match");
      return;
    }
    reset();
  };

  const handleStartAdvert = () => {
    if (!selectedCard) {
      toast.error("Please select a seller type first");
      return;
    }
    setCardOption(selectedCard);
    navigate("/place-add");
  };

  const handleGetDealerOffers = () => {
    if (!selectedCard) {
      toast.error("Please select a seller type first");
      return;
    }
    console.log("Selected seller type:", selectedCard);
    navigate("/ads");
    // Add your dealer offers logic here
  };

  return (
    <div className="w-full relative overflow-hidden ">
      <img
        src={banner}
        alt="Banner"
        className="w-full h-[100vh] object-cover object-center"
      />
      <div className="absolute top-0 left-0 w-full">
        <AuthNav />
      </div>
      <div className="absolute top-1/2 left-1/2   w-11/12 flex flex-col justify-center items-center -translate-x-1/2 -translate-y-1/2 px-2  rounded-3xl">
        <div className="flex flex-col xmd:flex-row gap-4 xmd:w-[60%]">
          {/* First Card */}
          <div className="xmd:w-1/2 w-full bg-white rounded-3xl">
            <div className="bg-gray-200 rounded-t-3xl flex items-center justify-between px-5 py-2">
              <Title30 className="font-bold">Private Seller</Title30>
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="seller"
                  checked={selectedCard === "private"}
                  onChange={() => setSelectedCard("private")}
                  className="peer hidden"
                />
                <span className="w-5 h-5 rounded-full border-2 border-black flex items-center justify-center">
                  <span
                    className={`w-2.5 h-2.5 bg-black rounded-full ${
                      selectedCard === "private" ? "opacity-100" : "opacity-0"
                    }`}
                  ></span>
                </span>
              </label>
            </div>

            <div className="p-5 flex flex-col gap-4 justify-center items-center text-gray-500">
              <ul className="list-disc list-outside pl-5 text-start">
                <li>Maximise your selling price</li>
                <li>
                  Advertise to over 10 million people each month—4x more than
                  any other site*
                </li>
                <li>
                  Your sale, your terms. Sell when you're happy with the offer
                </li>
              </ul>

              <button
                onClick={handleStartAdvert}
                className="py-2 transition-all delay-100 duration-300 bg-black hover:bg-gray-400 text-white rounded-3xl w-fit px-5"
              >
                Start and Advert
              </button>

              <Link to={`/ads`}>See advertising prices →</Link>
            </div>
          </div>

          {/* Second Card */}
          <div className="xmd:w-1/2 w-full bg-white rounded-3xl">
            <div className="bg-gray-200 rounded-t-3xl flex items-center justify-between px-5 py-2">
              <Title30 className="font-bold">Professional Seller</Title30>
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="seller"
                  checked={selectedCard === "professional"}
                  onChange={() => setSelectedCard("professional")}
                  className="peer hidden"
                />
                <span className="w-5 h-5 rounded-full border-2 border-black flex items-center justify-center">
                  <span
                    className={`w-2.5 h-2.5 bg-black rounded-full ${
                      selectedCard === "professional"
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  ></span>
                </span>
              </label>
            </div>

            <div className="p-5 flex flex-col gap-4 justify-center items-center text-gray-500">
              <ul className="list-disc list-outside pl-5 text-start">
                <li>Sell for free, with vehicle collection included</li>
                <li>
                  Receive the best offer from thousands of trusted car dealers
                </li>
                <li>
                  Sell your car quickly and conveniently, usually in 4 days
                </li>
              </ul>

              <button
                onClick={handleStartAdvert}
                className="py-2 transition-all delay-100 duration-300 bg-black hover:bg-gray-400 text-white rounded-3xl w-fit px-5"
              >
                Start and Advert
              </button>

              <Link to={`/ads`}>See advertising prices →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Seller;
