import React from "react";

const AddTabs = ({tabs,step}) => {
  return <div className=" w-full overflow-x-auto">
      <div className=" w-full flex justify-center items-center gap-6">
        {
            tabs?.map((tab,index)=>(
                <div key={index} className={`flex ${ tab?.id <=step ?"text-[#DFDFDF] bg-primary":"text-primary bg-[#DFDFDF]"} whitespace-nowrap cursor-pointer items-center text-center justify-center px-6 py-[10px] rounded-[12px]  font-medium text-[20px] `}>
                    {tab?.title}

                </div>
            ))
        }

      </div>

        </div>;
};

export default AddTabs;
