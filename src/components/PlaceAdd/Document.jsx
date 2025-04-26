import React, { useEffect, useState } from "react";
import AddIcons from "../common/icons/AddIcons";
import { useFormContext } from "react-hook-form";

const Document = () => {
  const {
    setValue,
    register,
    trigger,
    formState: { errors },
  } = useFormContext();

  const [previewFile, setPreviewFile] = useState(null);

  // useEffect(() => {
  //   register("document", {
  //     required: "Document is required",
  //     validate: {
  //       lessThan10MB: (file) => {
  //         if (!file) return true;
  //         return file.size < 10 * 1024 * 1024 || "Max 10MB allowed";
  //       },
  //       acceptedFormats: (file) => {
  //         if (!file) return true;
  //         return (
  //           ["application/pdf", "image/jpeg", "image/png"].includes(
  //             file.type
  //           ) || "Only PDF, JPEG, or PNG files are accepted"
  //         );
  //       },
  //     },
  //   });
  // }, [register]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewFile(file);
     
    }
  };

  const handleRemove = () => {
    setPreviewFile(null);
    setValue("document", null, { shouldValidate: true });
    
  };

  return (
    <div className="px-[30px] py-6 border-[1px] border-[#BABABA] rounded-[16px] flex flex-col gap-[30px] w-full">
      <div className="flex justify-between items-center">
        <p className="text-[26px] text-primary font-medium">Document</p>
      </div>

      <div className="grid">
        {previewFile ? (
          <div className="max-w-[377px] min-h-[200px] px-6 py-3 rounded-[10px] border-[1px] border-solid border-[#6B6B6B] flex flex-col gap-3 justify-between">
            <div className="flex justify-between items-center">
              <p className="text-lg font-medium truncate">{previewFile.name}</p>
              <button
                type="button"
                onClick={handleRemove}
                className="text-red-500 hover:text-red-700"
              >
                Close
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center">
              {previewFile.type.includes("image") ? (
                <img
                  src={URL.createObjectURL(previewFile)}
                  alt="Preview"
                  className="max-h-[150px] max-w-full"
                />
              ) : (
                <p className="text-[#6B6B6B]">PDF document preview</p>
              )}
            </div>

            <p className="text-sm text-gray-500">
              Size: {(previewFile.size / 1024 / 1024).toFixed(2)} MB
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
              accept=".pdf, .doc, .docx, .ppt, .pptx"
              className="hidden w-full h-full"
              {...register("document", {
                required:"This field is required"
              })}
              onChange={handleFileChange}
            />
            <span>
              <AddIcons />
            </span>
            <p className="text-lg text-[#6B6B6B] font-normal">
              Please upload your document (e.g., radiographs, breeding papers)
            </p>
          </label>
        )}

        {errors.document && (
          <p className="text-red-500 text-sm mt-1">{errors.document.message}</p>
        )}
      </div>
    </div>
  );
};

export default Document;
