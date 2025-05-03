import React from "react";
import PedigreeChart from "../proffesionalDetails/PedigreeChart";
import { useFormContext } from "react-hook-form";

export const CommonInputWrapper2 = ({
  register,
  register_as,
  errors,
  validationRules,
  type,
  placeholder,
}) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="bg-gray-100 rounded-md p-2 xs:p-3 w-60 xs:w-80 text-center text-lg xs:text-xl ">
        {type === "text" && (
          <input
            {...register(register_as, validationRules)}
            className=" w-full bg-transparent border-none outline-none text-sm"
            placeholder={placeholder}
          />
        )}
      </div>

      {errors?.[register_as] && (
        <p className=" text-red-500 text-sm">{errors[register_as]?.message}</p>
      )}
    </div>
  );
};
const Pedigree = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  return (
    <div>
      <div className="p-4 xs:p-6 rounded-xl border bg-white w-full overflow-x-auto">
        <div className="flex min-w-[800px] xs:min-w-[1000px]">
          {/* Left Side */}
          <div className="flex flex-col justify-center mr-4 xs:mr-8">
            <div className="flex flex-col mb-8 xs:mb-12">
              <span className="text-lg xs:text-xl text-gray-500 mb-2">
                Sire line
              </span>
              <CommonInputWrapper2
                type="text"
                register={register}
                placeholder={`Sire`}
                register_as={`sire`}
                validationRules={{
                  required: "This field is required",
                }}
                errors={errors}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg xs:text-xl text-gray-500 mb-2">
                Dam line
              </span>
              <CommonInputWrapper2
                type="text"
                register={register}
                placeholder={`Dam`}
                register_as={`dam`}
                validationRules={{
                  required: "This field is required",
                }}
                errors={errors}
              />
            </div>
          </div>

          {/* Tree Lines */}
          <div className="flex-1 flex flex-col justify-around">
            {/* Sire Line */}
            <div className="flex justify-start items-center mb-8 xs:mb-10">
              <div className="flex items-center gap-3">
                <CommonInputWrapper2
                  type="text"
                  register={register}
                  placeholder={`S-S`}
                  register_as={`s-s`}
                  validationRules={{
                    required: "This field is required",
                  }}
                  errors={errors}
                />
                <div className="flex flex-col gap-3">
                  <CommonInputWrapper2
                    type="text"
                    register={register}
                    placeholder={`S-S-S`}
                    register_as={`s-s-s`}
                    validationRules={{
                      required: "This field is required",
                    }}
                    errors={errors}
                  />
                  <CommonInputWrapper2
                    type="text"
                    register={register}
                    placeholder={`S-S-D`}
                    register_as={`s-s-d`}
                    validationRules={{
                      required: "This field is required",
                    }}
                    errors={errors}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-start items-center mb-8 xs:mb-10">
              <div className="flex items-center gap-3">
                <CommonInputWrapper2
                  type="text"
                  register={register}
                  placeholder={`S-D`}
                  register_as={`s-d`}
                  validationRules={{
                    required: "This field is required",
                  }}
                  errors={errors}
                />

                <div className="flex flex-col gap-2">
                  <CommonInputWrapper2
                    type="text"
                    register={register}
                    placeholder={`S-D-S`}
                    register_as={`s-d-s`}
                    validationRules={{
                      required: "This field is required",
                    }}
                    errors={errors}
                  />
                  <CommonInputWrapper2
                    type="text"
                    register={register}
                    placeholder={`S-D-D`}
                    register_as={`s-d-d`}
                    validationRules={{
                      required: "This field is required",
                    }}
                    errors={errors}
                  />
                </div>
              </div>
            </div>

            {/* Dam Line */}
            <div className="flex justify-start items-center mb-8 xs:mb-10">
              <div className="flex items-center gap-3">
                <CommonInputWrapper2
                  type="text"
                  register={register}
                  placeholder={`D-S`}
                  register_as={`d-s`}
                  validationRules={{
                    required: "This field is required",
                  }}
                  errors={errors}
                />
                <div className="flex flex-col gap-3">
                  <CommonInputWrapper2
                    type="text"
                    register={register}
                    placeholder={`D-S-S`}
                    register_as={`d-s-s`}
                    validationRules={{
                      required: "This field is required",
                    }}
                    errors={errors}
                  />
                  <CommonInputWrapper2
                    type="text"
                    register={register}
                    placeholder={`D-S-D`}
                    register_as={`d-s-d`}
                    validationRules={{
                      required: "This field is required",
                    }}
                    errors={errors}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-start items-center">
              <div className="flex items-center gap-3">
              <CommonInputWrapper2
                    type="text"
                    register={register}
                    placeholder={`D-D`}
                    register_as={`d-d`}
                    validationRules={{
                      required: "This field is required",
                    }}
                    errors={errors}
                  />
                <div className="flex flex-col gap-3">
                <CommonInputWrapper2
                    type="text"
                    register={register}
                    placeholder={`D-D-S`}
                    register_as={`d-d-s`}
                    validationRules={{
                      required: "This field is required",
                    }}
                    errors={errors}
                  />
                       <CommonInputWrapper2
                    type="text"
                    register={register}
                    placeholder={`D-D-D`}
                    register_as={`d-d-d`}
                    validationRules={{
                      required: "This field is required",
                    }}
                    errors={errors}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pedigree;
