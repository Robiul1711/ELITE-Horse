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
    <div className="px-4 py-6 border border-gray-300 rounded-xl flex flex-col gap-4 w-full sm:px-6 sm:gap-6 lg:px-8 lg:gap-8">
      <div className="flex justify-between items-center">
        <p className="text-lg text-primary font-medium sm:text-xl lg:text-2xl">
          Document
        </p>
      </div>

      <div className="w-full">
        {file ? (
          <div className="w-full max-w-md min-h-[200px] px-4 py-3 rounded-lg border border-gray-400 flex flex-col gap-3 justify-between sm:px-6">
            <div className="flex justify-between items-center">
              <p className="text-base font-medium truncate sm:text-lg">
                {file.name}
              </p>
              <button
                type="button"
                onClick={handleRemove}
                className="text-red-500 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
              >
                Close
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center">
              {file.type?.includes("image") ? (
                <img
                  src={URL.createObjectURL(file)}
                  alt="Preview"
                  className="max-h-[150px] max-w-full object-contain"
                />
              ) : (
                <p className="text-gray-500">PDF document preview</p>
              )}
            </div>

            <p className="text-sm text-gray-500">
              Size: {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        ) : (
          <label
            htmlFor="fileValue"
            className={`w-full max-w-md cursor-pointer min-h-[200px] px-6 py-3 rounded-lg border-dashed flex flex-col gap-3 justify-center items-center ${
              errors.document
                ? "border-red-500 bg-red-50"
                : "border-gray-400 hover:border-primary hover:bg-gray-50"
            } border-2 transition-colors duration-200`}
          >
            <input
              id="fileValue"
              type="file"
              accept=".pdf, .jpeg, .jpg, .png"
              className="hidden"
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
            <span className="text-primary">
              <AddIcons />
            </span>
            <p className="text-base text-gray-500 font-normal text-center sm:text-lg">
              Please upload your document (e.g., radiographs, breeding papers)
            </p>
          </label>
        )}

        {errors.document && !file && (
          <p className="text-red-500 text-sm mt-1 sm:text-base">
            {errors.document.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default Document;