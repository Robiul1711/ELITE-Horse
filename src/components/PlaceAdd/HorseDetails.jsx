import React, { useEffect, useState } from "react";
import CommonInputWrapper from "../common/CommonInputWrapper";
import { useFormContext, Controller } from "react-hook-form";
import { Select, TreeSelect } from "antd";

const HorseDetails = () => {
  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    control,
    formState: { errors },
    watch,
  } = useFormContext();
  const [value, setValues] = useState();

  const onChange = (newValue) => {
    setValues(newValue);
    setValue("height", newValue, { shouldValidate: true });
  };
  const onPopupScroll = (e) => {
    console.log("onPopupScroll", e);
  };

  const treeData = [
    {
      value: "height hh (hands)",
      title: "height hh (hands)",
      selectable: false,
      children: [
        { value: "10.0", title: "10.0" },
        { value: "10.1", title: "10.1" },
        { value: "10.2", title: "10.2" },
        { value: "10.3", title: "10.3" },
        { value: "11.0", title: "11.0" },
        { value: "11.1", title: "11.1" },
        { value: "11.2", title: "11.2" },
        { value: "11.3", title: "11.3" },
        { value: "12.0", title: "12.0" },
        { value: "12.1", title: "12.1" },
        { value: "12.2", title: "12.2" },
        { value: "12.3", title: "12.3" },
        { value: "13.0", title: "13.0" },
        { value: "13.1", title: "13.1" },
        { value: "13.2", title: "13.2" },
        { value: "13.3", title: "13.3" },
        { value: "14.0", title: "14.0" },
        { value: "14.1", title: "14.1" },
        { value: "14.2", title: "14.2" },
        { value: "14.3", title: "14.3" },
        { value: "15.0", title: "15.0" },
        { value: "15.1", title: "15.1" },
        { value: "15.2", title: "15.2" },
        { value: "15.3", title: "15.3" },
        { value: "16.0", title: "16.0" },
        { value: "16.1", title: "16.1" },
        { value: "16.2", title: "16.2" },
        { value: "16.3", title: "16.3" },
        { value: "17.0", title: "17.0" },
        { value: "17.1", title: "17.1" },
        { value: "17.2", title: "17.2" },
        { value: "17.3", title: "17.3" },
        { value: "18.0", title: "18.0" },
      ],
    },
    {
      value: "cm (centimetres)",
      title: "cm (centimetres)",
      selectable: false,
      children: [
        { value: "101.60", title: "101.60" },
        { value: "104.14", title: "104.14" },
        { value: "106.68", title: "106.68" },
        { value: "109.22", title: "109.22" },
        { value: "111.76", title: "111.76" },
        { value: "114.30", title: "114.30" },
        { value: "116.84", title: "116.84" },
        { value: "119.38", title: "119.38" },
        { value: "121.92", title: "121.92" },
        { value: "124.46", title: "124.46" },
        { value: "127.00", title: "127.00" },
        { value: "129.54", title: "129.54" },
        { value: "132.08", title: "132.08" },
        { value: "134.62", title: "134.62" },
        { value: "137.16", title: "137.16" },
        { value: "139.70", title: "139.70" },
        { value: "142.24", title: "142.24" },
        { value: "144.78", title: "144.78" },
        { value: "147.32", title: "147.32" },
        { value: "149.86", title: "149.86" },
        { value: "152.40", title: "152.40" },
        { value: "154.94", title: "154.94" },
        { value: "157.48", title: "157.48" },
        { value: "160.02", title: "160.02" },
        { value: "162.56", title: "162.56" },
        { value: "165.10", title: "165.10" },
        { value: "167.64", title: "167.64" },
        { value: "170.18", title: "170.18" },
        { value: "172.72", title: "172.72" },
        { value: "175.26", title: "175.26" },
        { value: "177.80", title: "177.80" },
        { value: "180.34", title: "180.34" },
        { value: "182.88", title: "182.88" },
      ],
    },
  ];

  const colordata = [
    {
      id: 1,
      label: "Buckskin",
      value: "Buckskin",
    },
    {
      id: 2,
      label: "Chestnut",
      value: "Chestnut",
    },
    {
      id: 3,
      label: "Grey ",
      value: "Grey ",
    },
    {
      id: 4,
      label: "Piebald ",
      value: "Piebald ",
    },
    {
      id: 5,
      label: "Palomino  ",
      value: "Palomino  ",
    },
    {
      id: 6,
      label: "Dun",
      value: "Dun",
    },
    {
      id: 7,
      label: "Roan",
      value: "Roan",
    },
    {
      id: 8,
      label: "Tobiano",
      value: "Tobiano",
    },
  ];

  const sexoptions = [
    {
      id: 1,
      lable: "Mare",
      value: "Mare",
    },
    {
      id: 2,
      lable: "Gelding",
      value: "Gelding",
    },
    {
      id: 3,
      lable: "Stallion",
      value: "Stallion",
    },
  ];

  const categories = [
    { id: 1, label: "Horse For Sale", value: "Horse For Sale1" },
    { id: 2, label: "Horse For Lease", value: "Horse For Lease" },
  ];

  const breedoption = [
    {
      id: 1,
      label: "Andalusian Horse",
      value: "Andalusian Horse",
    },
    {
      id: 2,
      label: "Anglo Arab",
      value: "Anglo Arab",
    },
    {
      id: 3,
      label: "Appaloosa",
      value: "Appaloosa",
    },
    {
      id: 4,
      label: "Arab Partbred",
      value: "Arab Partbred",
    },
    {
      id: 5,
      label: "Bavarian Warmblood",
      value: "Bavarian Warmblood",
    },
    {
      id: 6,
      label: "Belgian Warmblood",
      value: "Belgian Warmblood",
    },
    {
      id: 6,
      label: "Brandenburg Warmblood",
      value: "Brandenburg Warmblood",
    },
    {
      id: 7,
      label: "British Warmblood",
      value: "British Warmblood",
    },
    {
      id: 8,
      label: "Clydesdale",
      value: "Clydesdale",
    },
    {
      id: 9,
      label: "Cob",
      value: "Cob",
    },
    {
      id: 10,
      label: "Connemara Pony",
      value: "Connemara Pony",
    },
    {
      id: 11,
      label: "Dales Pony",
      value: "Dales Pony",
    },
    {
      id: 12,
      label: "Danish Warmblood",
      value: "Danish Warmblood",
    },
    {
      id: 13,
      label: "Dartmoor",
      value: "Dartmoor",
    },
    {
      id: 14,
      label: "English thoroughbred",
      value: "English thoroughbred",
    },
    {
      id: 15,
      label: "Exmoor Pony",
      value: "Exmoor Pony",
    },
    {
      id: 16,
      label: "Frisian horse",
      value: "Frisian horse",
    },
    {
      id: 17,
      label: "German Riding Horse",
      value: "German Riding Horse",
    },
    {
      id: 18,
      label: "German Riding Pony",
      value: "German Riding Pony",
    },
    {
      id: 19,
      label: "German Sport Horse",
      value: "German Sport Horse",
    },
    {
      id: 20,
      label: "Gelderland",
      value: "Gelderland",
    },
    {
      id: 21,
      label: "Hackney",
      value: "Hackney",
    },
    {
      id: 22,
      label: "Hackney pony",
      value: "Hackney pony",
    },
    {
      id: 23,
      label: "Haflinger Horse",
      value: "Haflinger Horse",
    },
    {
      id: 24,
      label: "Hanoverian Horse",
      value: "Hanoverian Horse",
    },
    {
      id: 25,
      label: "Holstein",
      value: "Holstein",
    },
    {
      id: 26,
      label: "Irish Draught",
      value: "Irish Draught",
    },
    {
      id: 27,
      label: "Irish Sport Horse",
      value: "Irish Sport Horse",
    },
    {
      id: 28,
      label: "Irish X ",
      value: "Irish X ",
    },
    {
      id: 29,
      label: "Icelandic Horse ",
      value: "Icelandic Horse",
    },
    {
      id: 30,
      label: "Knabstrupper ",
      value: "Knabstrupper",
    },
    {
      id: 31,
      label: "KWPN",
      value: "KWPN",
    },
    {
      id: 32,
      label: "Lipizzaners",
      value: "Lipizzaners",
    },
    {
      id: 33,
      label: "Lusitanos",
      value: "Lusitanos",
    },
    {
      id: 34,
      label: "New Forest Pony",
      value: "New Forest Pony",
    },
    {
      id: 35,
      label: "Oldenburg",
      value: "Oldenburg",
    },
    {
      id: 36,
      label: "P.R.E",
      value: "P.R.E",
    },
    {
      id: 37,
      label: "Rhineland",
      value: "Rhineland",
    },
    {
      id: 38,
      label: "Swedish Warmbloodos",
      value: "Swedish Warmbloodos",
    },
    {
      id: 39,
      label: "Selle Francais",
      value: "Selle Francais",
    },
    {
      id: 40,
      label: "Shetland Pony",
      value: "Shetland Pony",
    },
    {
      id: 41,
      label: "Trakehner",
      value: "Trakehner",
    },
    {
      id: 42,
      label: "Thoroughbred",
      value: "Thoroughbred",
    },
    {
      id: 43,
      label: "Warmblood",
      value: "Warmblood",
    },
    {
      id: 44,
      label: "Warmblood X",
      value: "Warmblood X",
    },
    {
      id: 45,
      label: "Welsh-A",
      value: "Welsh-A",
    },
    {
      id: 46,
      label: "Welsh-B",
      value: "Welsh-B",
    },
    {
      id: 47,
      label: "Welsh-C",
      value: "Welsh-C",
    },
    {
      id: 48,
      label: "Welsh-D",
      value: "Welsh-D",
    },
    {
      id: 49,
      label: "Welsh-PB",
      value: "Welsh-PB",
    },
    {
      id: 50,
      label: "Westphalian ",
      value: "Westphalian ",
    },
    {
      id: 51,
      label: "Zangersheider Horse ",
      value: "Zangersheider Horse ",
    },
  ];

  const [isPOA, setIsPOA] = useState(false);

  useEffect(() => {
    setValue("offerValue", isPOA); // set the form value on checkbox toggle
    if (isPOA) {
      setValue("price", ""); // optional: clear the price field when POA is checked
    }
  }, [isPOA, setValue]);

  return (
    <div className="px-4 sm:px-6 md:px-[30px] py-4 sm:py-6 border-[1px] border-[#BABABA] rounded-lg md:rounded-[16px] flex flex-col gap-4 sm:gap-6 w-full">
      <p className="text-xl sm:text-2xl md:text-[26px] text-primary font-medium">
        Horse Details
      </p>
      <div className="flex flex-col gap-4 sm:gap-6 w-full">
        {/* First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full">
          <div className="flex flex-col gap-5 w-full">
            <div className="flex items-center gap-3 w-full">
              <label className="md:text-[20px] text-base font-medium text-primary">
                Price
              </label>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isPOA}
                  onChange={() => setIsPOA((prev) => !prev)}
                />
                <label className="text-[#999] text-base font-normal">
                  Offer a POA?
                </label>
              </div>
            </div>

            <div className="w-full px-6 py-3 rounded-[12px] flex items-center border-[1px] border-[#BaBABA] bg-[#DFDFDF]">
              <input
                {...register("price", {
                  required: !isPOA && "This field required",
                })}
                className="w-full text-sm border-none placeholder-primary outline-none bg-transparent text-primary"
                placeholder="Enter price"
                disabled={isPOA}
              />
            </div>

            {errors.price && (
              <p className="text-red-500 text-sm">{errors.price.message}</p>
            )}
          </div>
          <CommonInputWrapper
            type="select"
            register={register}
            register_as="category"
            validationRules={{
              required: "This field is required",
            }}
            setValue={setValue}
            label="Category"
            options={categories}
            placeholder="Categories"
            errors={errors}
          />

          <CommonInputWrapper
            type="number"
            label="Age"
            register={register}
            register_as="age"
            placeholder="Enter Age"
            validationRules={{
              required: "This field is required",
            }}
            errors={errors}
          />
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className=" flex flex-col gap-5">
            <label className="md:text-[20px] text-base font-medium text-primary]">
              Height
            </label>
            <div className=" w-full  px-6 py-2 rounded-[12px] flex items-center  border-[1px] border-[#BABABA] bg-[#DFDFDF]">
              <Controller
                name="height"
                control={control} // Make sure to pass the control prop from useFormContext
                rules={{ required: "This field is required" }} // Add validation rules here
                render={({ field, fieldState: { error } }) => (
                  <div className="flex flex-col gap-1 w-full">
                    <TreeSelect
                      {...field}
                      showSearch
                      style={{ width: "100%" }}
                      value={field.value}
                      styles={{
                        popup: { root: { maxHeight: 400, overflow: "auto" } },
                      }}
                      placeholder="Height"
                      allowClear
                      onChange={(value) => {
                        field.onChange(value); // Update form value
                        trigger("height"); // Trigger validation
                      }}
                      treeData={treeData}
                      onPopupScroll={onPopupScroll}
                      className="custom-select"
                      status={error ? "error" : ""} // Show error status in Ant Design
                    />
                  </div>
                )}
              />
            </div>
            {errors.height && (
              <p className="text-red-500 text-sm">{errors.height.message}</p>
            )}
          </div>
          <CommonInputWrapper
            type="select"
            label="Color"
            placeholder="Color Choose"
            register={register}
            register_as="color"
            validationRules={{ required: "This field is required" }}
            errors={errors}
            setValue={setValue}
            options={colordata}
          />
          <CommonInputWrapper
            type="select"
            label="Sex"
            placeholder="Choose"
            register={register}
            register_as="sex"
            validationRules={{ required: "This field is required" }}
            errors={errors}
            setValue={setValue}
            options={sexoptions}
          />
        </div>

        <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <CommonInputWrapper
            type="select"
            label="Breed"
            placeholder="Breed Choose"
            register={register}
            register_as="breed"
            validationRules={{ required: "This field is required" }}
            errors={errors}
            setValue={setValue}
            options={breedoption}
          />
        </div>
      </div>
    </div>
  );
};

export default HorseDetails;
