import { useState, useRef } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  selectedImage: string | null;
  onClear: () => void;
  isLoading: boolean;
}

const ImageUpload = ({ onImageSelect, selectedImage, onClear, isLoading }: ImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && (file.type === "image/jpeg" || file.type === "image/png")) {
      onImageSelect(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      {!selectedImage ? (
        <div
          onClick={handleClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "group relative cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300",
            isDragging
              ? "border-primary bg-primary/5 shadow-lg"
              : "border-border bg-secondary/30 hover:border-primary/50 hover:bg-primary/5 hover:shadow-md"
          )}
        >
          <div className="flex flex-col items-center gap-4">
            <div className="rounded-full bg-primary/10 p-4 transition-transform group-hover:scale-110">
              <Upload className="h-10 w-10 text-primary" />
            </div>
            <div className="space-y-2">
              <p className="text-lg font-semibold text-foreground">
                Drop your leaf image here
              </p>
              <p className="text-sm text-muted-foreground">
                or click to browse (JPG, PNG)
              </p>
            </div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleFileChange}
            className="hidden"
            disabled={isLoading}
          />
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden border-2 border-border shadow-lg">
          <img
            src={selectedImage}
            alt="Uploaded leaf"
            className="w-full h-auto max-h-[500px] object-contain bg-secondary/30"
          />
          <Button
            onClick={onClear}
            size="icon"
            variant="destructive"
            className="absolute top-4 right-4 rounded-full shadow-lg"
            disabled={isLoading}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
