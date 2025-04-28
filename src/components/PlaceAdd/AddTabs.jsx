import React from "react";

const AddTabs = ({ tabs, step }) => {
  return (
    <div className="w-full overflow-x-auto px-4">
      <div className="w-full flex justify-start md:justify-center items-center gap-2 md:gap-4 lg:gap-6 min-w-max">
        {tabs?.map((tab, index) => (
          <div
            key={index}
            className={`flex ${
              tab?.id <= step
                ? "text-[#DFDFDF] bg-primary"
                : "text-primary bg-[#DFDFDF]"
            } whitespace-nowrap cursor-pointer items-center text-center justify-center px-3 py-2 md:px-4 md:py-[8px] lg:px-6 lg:py-[10px] rounded-lg md:rounded-[12px] font-medium text-sm sm:text-base md:text-lg lg:text-[20px]`}
          >
            {tab?.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddTabs;
