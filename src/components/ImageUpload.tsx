'use client';

import { useState, useRef, DragEvent, ChangeEvent } from 'react';

interface ImageUploadProps {
  onImageUpload: (image: string) => void;
  currentImage: string | null;
}

export default function ImageUpload({ onImageUpload, currentImage }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('이미지 파일만 업로드 가능해요! 📸');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      onImageUpload(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className="rounded-3xl p-10 text-center cursor-pointer transition-all duration-300"
        style={{
          border: `3px dashed ${isDragging ? '#FBBF24' : 'rgba(147,197,253,0.35)'}`,
          background: isDragging ? 'rgba(251,191,36,0.06)' : 'rgba(255,255,255,0.04)',
          transform: isDragging ? 'scale(1.02)' : 'scale(1)',
        }}
      >
        {currentImage ? (
          <div className="space-y-4">
            <img
              src={currentImage}
              alt="업로드된 문제"
              className="max-h-72 mx-auto rounded-2xl object-contain"
              style={{ boxShadow: '0 4px 24px rgba(251,191,36,0.2)' }}
            />
            <p className="font-medium text-sm" style={{ color: '#93C5FD' }}>
              🔄 클릭하여 다른 사진으로 교체하기
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-6xl">📸</div>
            <div>
              <p className="text-xl font-bold" style={{ color: '#93C5FD' }}>
                문제 사진을 드래그하거나 클릭하여 업로드
              </p>
              <p className="mt-2 text-sm" style={{ color: '#6B7280' }}>
                JPG, PNG, WEBP 형식 지원
              </p>
            </div>
          </div>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}
