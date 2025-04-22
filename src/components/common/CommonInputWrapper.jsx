import { Select, Space } from "antd";

import React, { useState } from "react";

import { FaEye, FaEyeSlash, FaTimes } from "react-icons/fa";

const CommonInputWrapper = ({
  label = "",
  labelStar = "",
  register_as = "",
  register = "",
  errors = {},
  type = "",
  icon,
  validationRules = {},
  placeholder = "",
  options = [],
  setValue,
  disabled = false,
  value = "",
  multiple,
}) => {
  const commonInputBox = ` w-full  px-4 ${
    type === "select" ? "py-2 bg-transparent" : "py-3 bg-[#F5F5F5]"
  } rounded-[100px] flex items-center`;
  const commonInputField = ` w-full md:text-base  text-[14px] border-none placeholder-fadeColor outline-none bg-transparent text-primary ${
    type === "textarea" && "h-[100px]"
  } `;

  const [show, setShow] = useState(false);

  const handleChange = (value) => {
    setValue(register_as, value, { shouldValidate: true });
  };

  return (
    <div className="flex flex-col gap-2  w-full">
      {label && (
        <label
          htmlFor={register_as}
          className="md:text-base text-[14px] font-medium text-primary"
        >
          {label}{" "}
          {labelStar && <span className="text-red-500">{labelStar}</span>}
        </label>
      )}

      <div className={commonInputBox}>
        {type === "text" && (
          <input
            type="text"
            defaultValue={value}
            name={register_as}
            id={register_as}
            {...register(register_as, validationRules)}
            placeholder={placeholder}
            className={commonInputField}
          />
        )}
        {type === "password" && (
          <>
            <input
              type={show ? "text" : "password"}
              name={register_as}
              id={register_as}
              {...register(register_as, validationRules)}
              placeholder={placeholder}
              className={commonInputField}
            />
            <button
              type="button"
              onClick={() => setShow((prevState) => !prevState)}
              className=""
            >
              {show ? <FaEye /> : <FaEyeSlash />}
            </button>
          </>
        )}
        {type === "textarea" && (
          <textarea
            name={register_as}
            id={register_as}
            {...register(register_as, validationRules)}
            placeholder={placeholder}
            className={commonInputField}
          />
        )}
        {type === "select" && options && (
          <Select
            mode={multiple ? "multiple" : undefined}
            placeholder={placeholder}
            style={{ width: "100%" }}
            onChange={handleChange}
            options={options}
          />
        )}
        {type === "number" && (
          <input
            type="number"
            name={register_as}
            defaultValue={value}
            id={register_as}
            {...register(register_as, validationRules)}
            placeholder={placeholder}
            className={`${commonInputField} no-spin`}
          />
        )}
        {type === "email" && (
          <input
            type="email"
            defaultValue={value}
            name={register_as}
            id={register_as}
            {...register(register_as, validationRules)}
            placeholder={placeholder}
            className={commonInputField}
            disabled={disabled}
          />
        )}
        {icon && <span>{icon}</span>}
      </div>

      {errors?.[register_as] && (
        <p className=" text-red-500 text-sm">{errors[register_as]?.message}</p>
      )}
    </div>
  );
};

export default CommonInputWrapper;
