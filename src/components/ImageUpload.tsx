import React, { useState, useRef } from 'react';
import { Upload, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ImageUploadProps {
  onImageSelect: (imageData: string) => void;
  onClear: () => void;
  currentImage?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelect, onClear, currentImage }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        onImageSelect(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="image-upload-container">
      <label className="upload-label">Product Image (Mandatory)</label>
      
      <div 
        className={`upload-zone ${isDragging ? 'dragging' : ''} ${currentImage ? 'has-image' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        onClick={() => !currentImage && fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={(e) => e.target.files && handleFile(e.target.files[0])}
          accept="image/*"
          style={{ display: 'none' }}
        />

        <AnimatePresence mode="wait">
          {currentImage ? (
            <motion.div 
              key="preview"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="image-preview-wrapper"
            >
              <img src={currentImage} alt="Product Preview" className="upload-preview" />
              <button className="clear-image-btn" onClick={(e) => { e.stopPropagation(); onClear(); }}>
                <X size={16} />
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="upload-placeholder"
            >
              <div className="upload-icon-circle">
                <Upload size={24} />
              </div>
              <p>Drag and drop product image, or click to browse</p>
              <span className="upload-hint">Supports: JPG, PNG, WEBP</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .image-upload-container {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          width: 100%;
        }

        .upload-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .upload-zone {
          height: 300px;
          border: 2px dashed var(--border-color);
          border-radius: 12px;
          background: var(--bg-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-smooth);
          position: relative;
          overflow: hidden;
        }

        .upload-zone.dragging {
          border-color: var(--brand-accent);
          background: rgba(var(--brand-accent-rgb), 0.05);
          transform: scale(1.02);
        }

        .upload-zone.has-image {
          border-style: solid;
        }

        .upload-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          color: var(--text-secondary);
          text-align: center;
          padding: 2rem;
        }

        .upload-icon-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--brand-accent);
          box-shadow: var(--shadow-sm);
        }

        .upload-hint {
          font-size: 0.75rem;
          opacity: 0.6;
        }

        .image-preview-wrapper {
          width: 100%;
          height: 100%;
          position: relative;
        }

        .upload-preview {
          width: 100%;
          height: 100%;
          object-fit: contain;
          background: #ebebeb33;
        }

        .clear-image-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          background: var(--bg-primary);
          color: var(--text-primary);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-md);
          border: 1px solid var(--border-color);
          z-index: 5;
        }

        .clear-image-btn:hover {
          background: #ff4757;
          color: white;
          border-color: #ff4757;
        }
      `}</style>
    </div>
  );
};

export default ImageUpload;
