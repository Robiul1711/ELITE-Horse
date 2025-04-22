import React from "react";
import { Link } from "react-router-dom";

const Button = ({ name, icon, className, path }) => {
  return (
    <Link
      to={path}
      className={`${className}  py-[10px] rounded-[100px] hover:opacity-85 duration-300 flex items-center lg:gap-3 gap-2 lg:text-lg text-base text-white font-medium border-[1px] border-[#6B6B6B]`}
    >
      <p className="">{name}</p>
      {icon && <span>{icon}</span>}
    </Link>
  );
};

export default Button;
