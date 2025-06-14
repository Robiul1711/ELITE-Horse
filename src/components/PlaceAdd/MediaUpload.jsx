import React, { useMemo } from "react";
import PlusIcon from "../common/icons/PlusIcon";
import { useFormContext } from "react-hook-form";
import { FaTimes } from "react-icons/fa";

const MediaUpload = () => {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const photos = watch("photos") || [];
  const video = watch("video");
  const videoLink = watch("videoLink");
  const document = watch("document");

  // Avoid flickering by memoizing video preview
  const videoURL = useMemo(() => (video ? URL.createObjectURL(video) : null), [video]);

  const handlePhotoChange = (e) => {
    if (e.target.files) {
      const newPhotos = Array.from(e.target.files);
      setValue("photos", [...photos, ...newPhotos]);
    }
  };

  const handleFileChange = (fieldName, e) => {
    if (e.target.files?.[0]) {
      setValue(fieldName, e.target.files[0]);
    }
  };

  const removeFile = (fieldName, index = null) => {
    if (index !== null) {
      const updatedPhotos = photos.filter((_, i) => i !== index);
      setValue("photos", updatedPhotos);
    } else {
      setValue(fieldName, null);
    }
  };

  const isVideoUploadDisabled = !!videoLink;
  const isVideoLinkDisabled = !!video;

  return (
    <div className="px-4 sm:px-6 md:px-[30px] py-4 sm:py-6 border-[1px] border-[#BABABA] rounded-lg md:rounded-[16px] flex flex-col gap-4 sm:gap-6 w-full">
      <p className="text-xl sm:text-2xl md:text-[26px] text-primary font-medium">
        Media Upload
      </p>

      <div className="grid grid-cols-3 gap-6">
        {/* Image Upload */}
        <div className="flex flex-col gap-5">
          <label className="md:text-[20px] text-base font-medium text-primary">
            Please upload at least one photo:
            {errors.photos && (
              <span className="text-red-500 text-sm ml-2">(Required)</span>
            )}
          </label>

          <div className="border-[1px] border-dashed border-[#6B6B6B] min-h-[277px] overflow-y-auto rounded-[10px] p-2 flex flex-wrap gap-2 content-start">
            {/* Initial upload view if no image uploaded */}
            {photos.length === 0 && (
              <label
                htmlFor="photos"
                className="w-full h-[250px] flex justify-center items-center cursor-pointer"
              >
                <input
                  type="file"
                  id="photos"
                  className="hidden"
                  accept="image/*"
                  multiple
                  {...register("photos", { required: true })}
                  onChange={handlePhotoChange}
                />
                <div className="flex flex-col gap-3 justify-center items-center">
                  <PlusIcon />
                  <p className="text-[#6B6B6B] text-base font-normal text-center">
                    Upload Images
                  </p>
                </div>
              </label>
            )}

            {/* After at least one image is uploaded */}
            {photos.length > 0 && (
              <>
                {/* Add More Image Button at top */}
                <label
                  htmlFor="photos"
                  className="w-32 h-32 border border-dashed border-[#ccc] flex justify-center items-center rounded cursor-pointer"
                >
                  <input
                    type="file"
                    id="photos"
                    className="hidden"
                    accept="image/*"
                    multiple
                    {...register("photos",{ required: false })}
                    onChange={handlePhotoChange}
                  />
                  <div className="flex flex-col gap-1 justify-center items-center">
                    <PlusIcon />
                    <p className="text-xs text-[#6B6B6B] text-center">Add More</p>
                  </div>
                </label>

                {/* Image Previews */}
                {photos.map((photo, index) => (
                  <div key={index} className="relative w-32 h-32">
                    <img
                      src={URL.createObjectURL(photo)}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-full object-cover rounded"
                    />
                    <button
                      type="button"
                      className="absolute top-1 right-1 bg-white rounded-full p-1"
                      onClick={() => removeFile("photos", index)}
                    >
                      <FaTimes className="text-red-500 text-xs" />
                    </button>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Video Upload */}
        <div className="flex flex-col gap-5">
          <label className="md:text-[20px] text-base font-medium text-primary">
            Please upload video or paste link
          </label>

          <div className="flex flex-col gap-6 min-h-[277px]">
            <label
              htmlFor="video"
              className={`border-[1px] border-dashed border-[#6B6B6B] min-h-[200px] flex justify-center items-center rounded-[10px] relative overflow-hidden ${
                isVideoUploadDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              <input
                type="file"
                id="video"
                className="hidden"
                accept="video/*"
                disabled={isVideoUploadDisabled}
                {...register("video")}
                onChange={(e) => handleFileChange("video", e)}
              />

              {videoURL ? (
                <>
                  <video
                    src={videoURL}
                    className="absolute inset-0 w-full h-full object-cover"
                    controls
                  />
                  <button
                    type="button"
                    className="absolute top-2 right-2 bg-white rounded-full p-1"
                    onClick={() => removeFile("video")}
                  >
                    <FaTimes className="text-red-500" />
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-3 justify-center items-center">
                  <PlusIcon />
                  <p className="text-[#6B6B6B] text-base font-normal">
                    {isVideoUploadDisabled ? "Video link provided" : "Upload Video"}
                  </p>
                </div>
              )}
            </label>

            <div className="relative">
              <input
                type="text"
                placeholder="Paste video link"
                className="px-6 py-[10px] w-full border-[1px] border-[#BABABA] bg-[#FEFEFE] rounded-[12px] outline-none placeholder-[#999] text-[20px] font-normal text-primary disabled:opacity-50"
                disabled={isVideoLinkDisabled}
                {...register("videoLink")}
              />
              {(videoLink || isVideoLinkDisabled) && (
                <button
                  type="button"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                  onClick={() => setValue("videoLink", "")}
                >
                  <FaTimes className="text-red-500" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Document Upload */}
        <div className="flex flex-col gap-5">
          <label className="md:text-[20px] text-base font-medium text-primary">
            Please upload relevant documents
          </label>

          <label
            htmlFor="document"
            className="border-[1px] border-dashed cursor-pointer border-[#6B6B6B] min-h-[277px] flex justify-center items-center rounded-[10px] relative"
          >
            <input
              type="file"
              id="document"
              className="hidden"
              {...register("document")}
              onChange={(e) => handleFileChange("document", e)}
            />

            {document ? (
              <>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                  <p className="text-center break-all">{document.name}</p>
                </div>
                <button
                  type="button"
                  className="absolute top-2 right-2 bg-white rounded-full p-1"
                  onClick={() => removeFile("document")}
                >
                  <FaTimes className="text-red-500" />
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-3 justify-center items-center">
                <PlusIcon />
                <p className="text-[#6B6B6B] text-base font-normal">
                  Upload Document
                </p>
              </div>
            )}
          </label>
        </div>
      </div>
    </div>
  );
};

export default MediaUpload;
