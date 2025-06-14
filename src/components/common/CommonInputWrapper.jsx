import { Select, Space } from "antd";
import React, { useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import { FaEye, FaEyeSlash, FaTimes } from "react-icons/fa";

const CommonInputWrapper = ({
  label = "",
  labelStar = "",
  register_as = "",
  register,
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
  showLabel,
  label2,
  control,
}) => {
  const commonInputBox = ` w-full  px-6 ${
    type === "select" ? "py-2 " : "py-3 "
  } rounded-[12px] flex items-center  border-[1px] border-[#BABABA] bg-[#DFDFDF]`;
  const commonInputField = ` w-full  text-sm border-none placeholder-primary outline-none bg-transparent text-primary ${
    type === "textarea" && "h-[100px]"
  } `;

  const [show, setShow] = useState(false);

  const handleChange = (value) => {
    setValue(register_as, value, { shouldValidate: true });
  };

  useEffect(() => {
    if (register && register_as) {
      register(register_as, validationRules);
    }
  }, [register, register_as, validationRules]);

  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="flex gap-3 items-center justify-between">
        {label && (
          <label
            htmlFor={register_as}
            className="md:text-[20px] text-base font-medium text-primary"
          >
            {label}{" "}
            {labelStar && <span className="text-red-500">{labelStar}</span>}
          </label>
        )}
        {showLabel && (
          <div className="flex items-center gap-2">
            <Controller
              name={showLabel}
              control={control}
              defaultValue={false}
              render={({ field }) => (
                <input
                  type="checkbox"
                  id={showLabel}
                  checked={field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                />
              )}
            />
            <label
              htmlFor={showLabel}
              className="text-[14px] font-medium text-primary"
            >
              {label2}
            </label>
          </div>
        )}
      </div>

      <div className={commonInputBox}>
        {type === "text" && (
          <input
            type="text"
            defaultValue={value}
            name={register_as}
            disabled={disabled}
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
          <Controller
            name={register_as}
            render={({ field }) => (
              <Select
                {...field}
                mode={multiple ? "multiple" : undefined}
                placeholder={placeholder}
                className="custom-select"
                style={{ width: "100%" }}
                showSearch
                options={options}
              />
            )}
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
        <p className="text-red-500 text-sm">{errors[register_as]?.message}</p>
      )}
    </div>
  );
};

export default CommonInputWrapper;
