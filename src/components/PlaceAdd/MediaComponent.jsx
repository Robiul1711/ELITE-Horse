import React, { useCallback, useEffect, useRef, useState } from "react";

const MediaComponent = ({ 
  icon, 
  title, 
  acceptedFileTypes, 
  onChange, 
  onRemove,
  currentFile,
  isVideo = false
}) => {
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!currentFile) {
      setPreviewUrl(null);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(reader.result);
    reader.readAsDataURL(currentFile);

    return () => {
      reader.onload = null;
    };
  }, [currentFile]);

  const handleFileChange = useCallback((e) => {
    const file = e.target.files[0];
    if (file) {
      onChange(file);
    }
    e.target.value = null;
  }, [onChange]);

  const handleRemove = useCallback((e) => {
    e.stopPropagation();
    e.preventDefault();
    onRemove();
  }, [onRemove]);

  const handleContainerClick = useCallback((e) => {
    if (e.target.closest('.preview-container') || e.target.closest('.close-btn')) {
      return;
    }
    fileInputRef.current?.click();
  }, []);

  return (
    <div 
      className="relative max-w-[377px] sm:max-w-[320px] md:max-w-[400px] min-h-[200px] sm:min-h-[180px] rounded-[10px] border-[1px] border-dashed border-[#6B6B6B] overflow-hidden cursor-pointer"
      onClick={handleContainerClick}
    >
      <input 
        ref={fileInputRef}
        className="hidden" 
        type="file" 
        accept={acceptedFileTypes}
        onChange={handleFileChange}
      />
      
      {currentFile ? (
        <div className="preview-container w-full h-full">
          <div className="absolute inset-0">
            {isVideo ? (
              <video 
                src={previewUrl} 
                className="w-full h-full object-cover"
                controls={false}
                muted
              />
            ) : (
              <img 
                src={previewUrl} 
                alt="Preview" 
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="close-btn absolute top-2 right-2 bg-white rounded-full p-1 shadow-md hover:bg-gray-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col gap-3 justify-center items-center p-6 sm:p-4 md:p-5">
          <span>{icon}</span>
          <p className="text-lg text-[#6B6B6B] font-normal text-center">{title}</p>
        </div>
      )}
    </div>
  );
};

export default MediaComponent;
