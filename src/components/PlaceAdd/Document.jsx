import React from "react";
import AddIcons from "../common/icons/AddIcons";
import { useFormContext, useWatch } from "react-hook-form";

const Document = () => {
  const {
    setValue,
    register,
    trigger,
    formState: { errors },
    control,
  } = useFormContext();

  const file = useWatch({ control, name: "document" });

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("document", file, { shouldValidate: true });
      
    }
  };

  const handleRemove = () => {
    setValue("document", null, { shouldValidate: true });
    trigger("document");
  };



  return (
    <div className="px-[30px] py-6 border-[1px] border-[#BABABA] rounded-[16px] flex flex-col gap-[30px] w-full">
      <div className="flex justify-between items-center">
        <p className="text-[26px] text-primary font-medium">Document</p>
      </div>

      <div className="grid">
        {file ? (
          <div className="max-w-[377px] min-h-[200px] px-6 py-3 rounded-[10px] border-[1px] border-solid border-[#6B6B6B] flex flex-col gap-3 justify-between">
            <div className="flex justify-between items-center">
              <p className="text-lg font-medium truncate">{file.name}</p>
              <button
                type="button"
                onClick={handleRemove}
                className="text-red-500 hover:text-red-700"
              >
                Close
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center">
              {file.type?.includes("image") ? (
                <img
                  src={URL.createObjectURL(file)}
                  alt="Preview"
                  className="max-h-[150px] max-w-full"
                />
              ) : (
                <p className="text-[#6B6B6B]">PDF document preview</p>
              )}
            </div>

            <p className="text-sm text-gray-500">
              Size: {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        ) : (
          <label
            htmlFor="fileValue"
            className={`max-w-[377px] cursor-pointer min-h-[200px] px-6 py-3 rounded-[10px] border-[1px] border-dashed ${
              errors.document ? "border-red-500" : "border-[#6B6B6B]"
            } flex flex-col gap-3 justify-center items-center`}
          >
            <input
              id="fileValue"
              type="file"
              accept=".pdf, .jpeg, .jpg, .png"
              className="hidden w-full h-full"
              {...register("document", {
                required: "Document is required",
                validate: {
                  lessThan10MB: (file) =>
                    !file || file.size < 10 * 1024 * 1024 || "Max 10MB allowed",
                  acceptedFormats: (file) =>
                    !file ||
                    ["application/pdf", "image/jpeg", "image/png"].includes(
                      file.type
                    ) ||
                    "Only PDF, JPEG, or PNG files are accepted",
                },
              })}
              onChange={handleFileChange}
            />
            <span>
              <AddIcons />
            </span>
            <p className="text-lg text-[#6B6B6B] font-normal text-center">
              Please upload your document (e.g., radiographs, breeding papers)
            </p>
          </label>
        )}

        {(errors.document && !file) && (
          <p className="text-red-500 text-sm mt-1">{errors.document.message}</p>
        )}
      </div>
    </div>
  );
};

export default Document;
