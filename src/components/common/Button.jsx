import React from "react";
import { Link } from "react-router-dom";

const Button = ({ name, icon, className, path }) => {
  return (
    <Link
      to={path}
      className={`${className}  py-[10px] rounded-[100px] flex items-center gap-3 text-lg text-white font-medium`}
    >
      <p className="">{name}</p>
      {icon && <span>{icon}</span>}
    </Link>
  );
};

export default Button;
