import React from "react";

export default function PedigreeChart() {
  return (
    <div className="p-4 xs:p-6 rounded-xl border bg-white w-full overflow-x-auto">
      <div className="flex min-w-[800px] xs:min-w-[1000px]">

        {/* Left Side */}
        <div className="flex flex-col justify-center mr-4 xs:mr-8">
          <div className="flex flex-col mb-8 xs:mb-12">
            <span className="text-lg xs:text-xl text-gray-500 mb-2">Sire line</span>
            <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl">Sire</div>
          </div>
          <div className="flex flex-col">
            <span className="text-lg xs:text-xl text-gray-500 mb-2">Dam line</span>
            <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl">Dam</div>
          </div>
        </div>

        {/* Tree Lines */}
        <div className="flex-1 flex flex-col justify-around">
          
          {/* Sire Line */}
          <div className="flex justify-start items-center mb-8 xs:mb-10">
            <div className="flex items-center">
              <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl mr-2">S-S</div>
              <div className="flex flex-col">
                <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl mb-2">S-S-S</div>
                <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl">S-S-D</div>
              </div>
            </div>
          </div>

          <div className="flex justify-start items-center mb-8 xs:mb-10">
            <div className="flex items-center">
              <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl mr-2">S-D</div>
              <div className="flex flex-col">
                <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl mb-2">S-D-S</div>
                <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl">S-D-D</div>
              </div>
            </div>
          </div>

          {/* Dam Line */}
          <div className="flex justify-start items-center mb-8 xs:mb-10">
            <div className="flex items-center">
              <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl mr-2">D-S</div>
              <div className="flex flex-col">
                <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl mb-2">D-S-S</div>
                <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl">D-S-D</div>
              </div>
            </div>
          </div>

          <div className="flex justify-start items-center">
            <div className="flex items-center">
              <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl mr-2">D-D</div>
              <div className="flex flex-col">
                <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl mb-2">D-D-S</div>
                <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl">D-D-D</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
