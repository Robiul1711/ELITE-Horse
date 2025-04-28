import React from "react";
import MediaComponent from "./MediaComponent";
import AddIcons from "../common/icons/AddIcons";
import AddVideo from "../common/icons/AddVideo";
import { useFormContext } from "react-hook-form";

const MediaUpload = () => {
  const { setValue, watch, formState: { errors }, trigger } = useFormContext();
  const files = watch("mediaFiles") || Array(5).fill(null);

  const handleFileChange = async (index, file) => {
    const newFiles = [...files];
    newFiles[index] = file;
    setValue("mediaFiles", newFiles, { shouldValidate: true });
    await trigger("mediaFiles");
  };

  const handleRemoveFile = async (index) => {
    const newFiles = [...files];
    newFiles[index] = null;
    setValue("mediaFiles", newFiles, { shouldValidate: true });
    await trigger("mediaFiles");
  };

  return (
    <div className="px-4 sm:px-6 md:px-[30px] py-4 sm:py-6 border-[1px] border-[#BABABA] rounded-lg md:rounded-[16px] flex flex-col gap-4 sm:gap-6 w-full">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0">
        <p className="text-xl sm:text-2xl md:text-[26px] text-primary font-medium">Media Upload</p>
        {errors?.mediaFiles && (
          <p className="text-red-500 text-xs sm:text-sm">
            {errors.mediaFiles.message}
          </p>
        )}
      </div>
      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {[0, 1, 2, 3].map((index) => (
          <MediaComponent 
            key={`image-${index}`}
            icon={<AddIcons />}
            title="Upload Image"
            acceptedFileTypes="image/*"
            onChange={(file) => handleFileChange(index, file)}
            onRemove={() => handleRemoveFile(index)}
            currentFile={files[index]}
            isVideo={false}
            className="h-full min-h-[120px] sm:min-h-[150px]"
          />
        ))}
        <MediaComponent 
          key="video"
          icon={<AddVideo />}
          title="Upload Video"
          acceptedFileTypes="video/*"
          onChange={(file) => handleFileChange(4, file)}
          onRemove={() => handleRemoveFile(4)}
          currentFile={files[4]}
          isVideo={true}
          className="h-full min-h-[120px] sm:min-h-[150px]"
        />
      </div>
    </div>
  );
};

export default MediaUpload;