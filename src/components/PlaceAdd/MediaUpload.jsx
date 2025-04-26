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
    <div className="px-[30px] py-6 border-[1px] border-[#BABABA] rounded-[16px] flex flex-col gap-[30px] w-full">
      <div className="flex justify-between items-center">
        <p className="text-[26px] text-primary font-medium">Media Upload</p>
        {errors?.mediaFiles && (
          <p className="text-red-500 text-sm">
            {errors.mediaFiles.message}
          </p>
        )}
      </div>
      <div className="grid grid-cols-4 gap-6">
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
        />
      </div>
    </div>
  );
};

export default MediaUpload;