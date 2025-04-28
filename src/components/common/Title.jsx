import React, { Children } from "react";

export const Title48 = ({ children, className }) => {
  return (
    <h2 className={`${className} text-primary font-bold  text-[24px] sm:text-[32px] md:text-[40px] lg:text-[48px]`}>
      {children}
    </h2>
  );
};
export const Title18 = ({ children, className }) => {
  return (
    <h2 className={`${className} text-secondary font-normal text-sm sm:text-base lg:text-[18px]`}>
      {children}
    </h2>
  );
};
export const Title20 = ({ children, className }) => {
  return (
    <h2 className={`${className} text-primary font-medium text-[20px]`}>
      {children}
    </h2>
  );
};
export const Title30 = ({ children, className }) => {
  return (
    <h2 className={`${className} text-[#333] font-medium text-[20px] sm:text-[24px] lg:text-[30px]`}>
      {children}
    </h2>
  );
};
export const Title24 = ({ children, className }) => {
  return (
    <h2 className={`${className} text-primary font-medium text-lg sm:text-[20px] lg:text-[24px]`}>
      {children} 
    </h2>
  );
};
