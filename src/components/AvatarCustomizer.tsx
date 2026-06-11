import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Shuffle, Check, Sparkles, RefreshCw } from 'lucide-react';

import defaultAvatar from '../assets/ava.png';

interface AvatarCustomizerProps {
  onImageChange?: (imageSrc: string) => void;
  initialImage?: string; // optional image from parent (App/Hero)
}

export default function AvatarCustomizer({ onImageChange, initialImage }: AvatarCustomizerProps) {

const DEFAULT_AVATAR = defaultAvatar;
  const [avatarOption, setAvatarOption] = useState<'default' | 'custom'>('default');
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [glowColor, setGlowColor] = useState<string>('emerald');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load saved preferences if any or respect parent-provided initialImage
  useEffect(() => {
    const savedCustom = localStorage.getItem('farhan_custom_avatar');
    const savedOption = localStorage.getItem('farhan_avatar_option');
    const savedGlow = localStorage.getItem('farhan_avatar_glow');

    if (savedCustom) {
      setCustomImage(savedCustom);
    }

    // If parent provided an initialImage that's different from the default avatar,
    // prefer it (useful when App passes its state). Otherwise fall back to saved prefs.
    if (initialImage && initialImage !== DEFAULT_AVATAR) {
      setCustomImage(initialImage);
      setAvatarOption('custom');
      if (onImageChange) onImageChange(initialImage);
    } else if (savedOption === 'custom' && savedCustom) {
      setAvatarOption('custom');
      if (onImageChange) onImageChange(savedCustom);
    } else {
      setAvatarOption('default');
      if (onImageChange) onImageChange(DEFAULT_AVATAR);
    }

    if (savedGlow) {
      setGlowColor(savedGlow);
    } else {
      setGlowColor('emerald');
    }
  }, [initialImage]);

  const handleOptionChange = (option: 'default' | 'custom') => {
    setAvatarOption(option);
    localStorage.setItem('farhan_avatar_option', option);
    if (option === 'default') {
      if (onImageChange) onImageChange(DEFAULT_AVATAR);
    } else if (option === 'custom' && customImage) {
      if (onImageChange) onImageChange(customImage);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      setCustomImage(base64);
      setAvatarOption('custom');
      localStorage.setItem('farhan_custom_avatar', base64);
      localStorage.setItem('farhan_avatar_option', 'custom');
      if (onImageChange) onImageChange(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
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
      processFile(e.dataTransfer.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const updateGlow = (color: string) => {
    setGlowColor(color);
    localStorage.setItem('farhan_avatar_glow', color);
  };

  const resetToDefault = () => {
    setAvatarOption('default');
    setCustomImage(null);
    setZoomLevel(1);
    setGlowColor('emerald');
    localStorage.removeItem('farhan_custom_avatar');
    localStorage.setItem('farhan_avatar_option', 'default');
    localStorage.removeItem('farhan_avatar_glow');
    if (onImageChange) onImageChange(DEFAULT_AVATAR);
  };

  const currentImageSrc = avatarOption === 'default' ? DEFAULT_AVATAR : (customImage || DEFAULT_AVATAR);

  const glowClasses: Record<string, string> = {
    emerald: 'ring-emerald-500 shadow-emerald-500/30',
    rose: 'ring-rose-500 shadow-rose-500/30',
    violet: 'ring-violet-500 shadow-violet-500/30',
    cyan: 'ring-cyan-500 shadow-cyan-500/30',
  };

  const glowColors = [
    { name: 'emerald', class: 'bg-emerald-500' },
    { name: 'rose', class: 'bg-rose-500' },
    { name: 'violet', class: 'bg-violet-500' },
    { name: 'cyan', class: 'bg-cyan-500' },
  ];

  return (
    <div id="avatar-customizer" className="bg-[#0c0c0d] backdrop-blur-md rounded-2xl p-6 border border-zinc-900 shadow-xl max-w-sm w-full mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-sans text-white font-medium text-sm flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          Interactive Portfolio Portrait
        </h3>
        <button 
          onClick={resetToDefault} 
          className="text-[10px] uppercase font-mono tracking-wider text-zinc-505 hover:text-zinc-300 flex items-center gap-1 transition-colors"
          title="Reset preferences"
        >
          <RefreshCw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Interactive Frame Box */}
      <div className="relative group flex justify-center mb-6">
        <div 
          className={`relative rounded-full w-48 h-48 overflow-hidden ring-4 ${glowClasses[glowColor]} shadow-2xl transition-all duration-300 flex items-center justify-center bg-zinc-950`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {/* Background Ambient Flare */}
          <div className="absolute inset-0 bg-radial from-transparent to-black/10 z-10 pointer-events-none" />

          {/* Loader Highlight when dragging over */}
          <AnimatePresence>
            {isDragging && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-emerald-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-3 text-center z-20 pointer-events-none"
              >
                <Upload className="w-8 h-8 text-emerald-400 animate-bounce mb-1" />
                <p className="font-mono text-xxs text-emerald-300">Drop your profile!</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Image Display */}
          <motion.img
            key={currentImageSrc}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: zoomLevel }}
            transition={{ duration: 0.3 }}
            src={currentImageSrc}
            alt="Muhammad Farhan Portfolio Portrait"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full"
            style={{ transformOrigin: 'center' }}
          />
        </div>

        {/* Dynamic Tag */}
        <div className="absolute -bottom-2 bg-zinc-950 text-emerald-400 font-mono text-xxxs px-3 py-1 rounded-full border border-emerald-500/30 shadow-md">
          {avatarOption === 'default' ? 'AI ILLUSTRATED AVATAR' : 'CUSTOMIZED PHOTO'}
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-2 bg-zinc-950 p-1.5 rounded-xl mb-4 border border-zinc-900">
        <button
          onClick={() => handleOptionChange('default')}
          className={`py-1.5 px-3 rounded-lg text-xs font-medium transition-all cursor-pointer ${
            avatarOption === 'default'
              ? 'bg-zinc-900 text-white shadow-xs'
              : 'text-zinc-500 hover:text-white'
          }`}
        >
          Farhan's Avatar
        </button>
        <button
          onClick={() => handleOptionChange('custom')}
          className={`py-1.5 px-3 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            avatarOption === 'custom'
              ? 'bg-zinc-900 text-white shadow-xs'
              : 'text-zinc-550 hover:text-white'
          }`}
        >
          <Upload className="w-3 h-3" />
          Your Custom Photo
        </button>
      </div>

      {/* Control panel based on active selection */}
      {avatarOption === 'custom' ? (
        <motion.div 
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-950/20 rounded-xl p-3 border border-zinc-900 mb-4"
        >
          {!customImage ? (
            <div 
              onClick={triggerFileInput}
              className="border border-dashed border-zinc-805 hover:border-emerald-500/50 rounded-lg p-4 text-center cursor-pointer transition-all bg-zinc-950/40"
            >
              <Upload className="w-5 h-5 text-zinc-500 mx-auto mb-1.5" />
              <p className="text-xxs text-zinc-400 font-sans">Drag & drop or <span className="text-emerald-400 underline font-medium">browse</span></p>
              <p className="text-[10px] text-zinc-650 mt-1">Supports JPG, PNG (Saved locally)</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xxs text-zinc-500">
                <span>Zoom Scale</span>
                <span className="font-mono">{Math.round(zoomLevel * 100)}%</span>
              </div>
              <input 
                type="range"
                min="0.8"
                max="1.8"
                step="0.05"
                value={zoomLevel}
                onChange={(e) => setZoomLevel(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 bg-zinc-900 rounded-lg appearance-none h-1.5"
              />
              <button 
                onClick={triggerFileInput}
                className="w-full py-1.5 px-2 bg-zinc-950 border border-zinc-900 hover:border-emerald-500/40 text-[10px] rounded-md text-zinc-300 transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <Shuffle className="w-3 h-3" />
                Change Custom Image
              </button>
            </div>
          )}
        </motion.div>
      ) : (
        <div className="text-xxs text-zinc-455 leading-relaxed mb-4 text-center px-1 font-sans">
          You are viewing Muhammad Farhan's customized representation. Toggle tabs to check how the uploader handles real-time formats instantly.
        </div>
      )}

      {/* Hidden file input */}
      <input 
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* Glow Color Customization */}
      <div className="flex items-center justify-between pt-3 border-t border-zinc-900">
        <span className="text-xxs text-zinc-500 font-mono font-bold tracking-wider">FRAME PROFILE SELECTOR</span>
        <div className="flex gap-2">
          {glowColors.map((col) => (
            <button
              key={col.name}
              onClick={() => updateGlow(col.name)}
              className={`w-4 h-4 rounded-full ${col.class} relative flex items-center justify-center transition-all cursor-pointer ${
                glowColor === col.name ? 'ring-[3px] ring-white scale-120' : 'hover:scale-110'
              }`}
            >
              {glowColor === col.name && (
                <Check className="w-2.5 h-2.5 text-black font-extrabold stroke-[3.5px]" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
