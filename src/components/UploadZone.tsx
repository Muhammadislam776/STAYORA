import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, Image as ImageIcon, CheckCircle, Trash2 } from 'lucide-react';

interface UploadZoneProps {
  label: string;
  accept?: string;
  fileValue: File | string | null;
  onFileSelect: (file: File | string | null) => void;
  helperText?: string;
  type?: 'image' | 'document';
}

export const UploadZone: React.FC<UploadZoneProps> = ({
  label,
  accept = 'image/*',
  fileValue,
  onFileSelect,
  helperText = 'Drag & drop file or click to browse',
  type = 'image',
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      // Create object URL for preview
      const previewUrl = URL.createObjectURL(selected);
      onFileSelect(previewUrl);
    }
  };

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
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const dropped = e.dataTransfer.files[0];
      const previewUrl = URL.createObjectURL(dropped);
      onFileSelect(previewUrl);
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-navy uppercase tracking-wider">
        {label}
      </label>

      {fileValue ? (
        <div className="relative group border border-gold/40 rounded-xl overflow-hidden bg-ivory p-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-3 overflow-hidden">
            {type === 'image' && typeof fileValue === 'string' ? (
              <img
                src={fileValue}
                alt="Uploaded Preview"
                className="w-14 h-14 object-cover rounded-lg border border-gold/30 flex-shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-navy/10 flex items-center justify-center text-navy flex-shrink-0">
                <FileText className="w-6 h-6 text-gold" />
              </div>
            )}
            <div className="overflow-hidden">
              <span className="text-xs font-bold text-navy truncate block">
                {typeof fileValue === 'string' ? 'Document_Uploaded.pdf' : (fileValue as File).name}
              </span>
              <span className="inline-flex items-center space-x-1 text-[10px] text-emerald-600 font-semibold mt-0.5">
                <CheckCircle className="w-3 h-3" />
                <span>Ready for admin verification</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onFileSelect(null)}
            className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-300 ${
            isDragging
              ? 'border-gold bg-gold/10 scale-[1.01]'
              : 'border-slate-300 hover:border-gold hover:bg-ivory'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            accept={accept}
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mx-auto mb-2">
            <UploadCloud className="w-5 h-5" />
          </div>

          <p className="text-xs font-bold text-navy">{helperText}</p>
          <p className="text-[10px] text-slate-400 mt-1">PNG, JPG, PDF up to 10MB</p>
        </div>
      )}
    </div>
  );
};
