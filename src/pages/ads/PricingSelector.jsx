import { useState } from "react";
import { Modal } from "antd";
import PaymentForm from "./PaymentForm";
import { Link } from "react-router-dom";
import { useValue } from "@/hooks/useValue";

const data = {
  Horses: [
    { title: "Basic Plan", category: "Competition Horse", price: "$50.00" },
    { title: "Standard", category: "Competition Horse", price: "$50.00" },
    { title: "Premium", category: "Competition Horse", price: "$50.00" },
    {
      title: "Standard",
      category: "Youngstock (foals - 2yo)",
      price: "$50.00",
    },
    {
      title: "Standard",
      category: "Youngstock (foals - 2yo)",
      price: "$50.00",
    },
  ],
  Horseboxes: [
    { title: "Basic Plan", category: "Horse Transport", price: "$150.00" },
    { title: "Standard", category: "Horsebox Rental", price: "$200.00" },
    { title: "Premium", category: "Luxury Horsebox", price: "$500.00" },
  ],
  Youngstock: [
    { title: "Basic Plan", category: "Horse Transport", price: "$150.00" },
    { title: "Standard", category: "Horsebox Rental", price: "$200.00" },
    { title: "Premium", category: "Luxury Horsebox", price: "$500.00" },
  ],
  Property: [
    { title: "Standard", category: "Ranch Property", price: "$1,000.0" },
    {
      title: "Premium",
      category: "Luxury Equestrian Property",
      price: "$5,000.0",
    },
  ],
};

export default function PricingSelector() {
  const [selectedTab, setSelectedTab] = useState("Horses");
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(0);
  const { chooseOption, setChooseOption } = useValue();

  const tabs = Object.keys(data);

  const plans = data[selectedTab];
  console.log(plans);

  const handleTabChange = (tab) => {
    setSelectedTab(tab);
    setSelectedPlanIndex(0); // Reset selection when tab changes
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  console.log(chooseOption);

  return (
    <div className="flex flex-col items-center gap-8 p-6 w-full">
      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-full p-2 gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabChange(tab)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              selectedTab === tab
                ? "bg-black text-white"
                : "text-gray-600 bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 w-full  xmd:w-3/4">
        {plans.map((plan, index) => (
          <div
            key={index}
            onClick={() => setSelectedPlanIndex(index)}
            className={`flex flex-col items-start gap-3 p-8 rounded-2xl border cursor-pointer transition-all duration-300 `}
          >
            <div className="text-sm font-semibold text-gray-700">
              {plan.title}
            </div>
            <div className="text-xs text-gray-500">{plan.category}</div>
            <div className={`text-5xl font-bold `}>{plan.price}</div>
            <div className="text-xs text-gray-500">Price</div>
            <Link
              to={`/signin`}
              className={`mt-2 w-full px-4 rounded-full py-2 text-sm font-semibold transition-all duration-300 border border-black text-black hover:bg-black hover:text-white `}
              onClick={() => setChooseOption(selectedTab)}
            >
              Create your listing
            </Link>
            {/* <button
              className={`mt-2 w-full rounded-full py-2 text-sm font-semibold transition-all duration-300 ${
                selectedPlanIndex === index
                  ? "bg-black text-white"
                  : "border border-black text-black hover:bg-black hover:text-white"
              }`}
              onClick={showModal}
            >
              Create your listing
            </button> */}
          </div>
        ))}

        {/* <Modal
          open={isModalOpen}
          onOk={handleOk}
          onCancel={handleCancel}
          footer={null}
        >
          <PaymentForm/>
        </Modal> */}
      </div>
    </div>
  );
}
