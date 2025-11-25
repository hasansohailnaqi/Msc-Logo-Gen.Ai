
import React, { useRef, useCallback } from 'react';

interface ImageUploaderProps {
  sourceImage: string;
  onImageChange: (base64Image: string) => void;
}

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

const UploadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);


const ImageUploader: React.FC<ImageUploaderProps> = ({ sourceImage, onImageChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const base64 = await fileToBase64(file);
        onImageChange(base64);
      } catch (error) {
        console.error("Error converting file to base64", error);
      }
    }
  }, [onImageChange]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <div className="aspect-video w-full bg-[#1a1a2e] rounded-lg overflow-hidden border-2 border-dashed border-gray-600 flex items-center justify-center mb-4">
        {sourceImage ? (
          <img src={sourceImage} alt="Source for logo generation" className="object-contain h-full w-full" />
        ) : (
          <p className="text-gray-500">No image selected</p>
        )}
      </div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      <button
        onClick={handleUploadClick}
        className="w-full flex items-center justify-center bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
      >
        <UploadIcon/>
        Change Image
      </button>
    </div>
  );
};

export default ImageUploader;
