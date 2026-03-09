import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImageIcon } from 'lucide-react';

interface LiveProjectThumbnailProps {
  images: string[];
  title: string;
  intervalMs?: number;
}

export function LiveProjectThumbnail({
  images,
  title,
  intervalMs = 2600,
}: LiveProjectThumbnailProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeImages = useMemo(() => images.filter(Boolean), [images]);

  useEffect(() => {
    if (safeImages.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeImages.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, safeImages.length]);

  if (!safeImages.length) {
    return (
      <div className="mb-6 overflow-hidden rounded-xl border border-dashed border-gray-600/80 bg-gray-900/50 aspect-video">
        <div className="flex h-full w-full items-center justify-center gap-2 text-sm text-gray-400">
          <ImageIcon className="w-5 h-5" />
          Thumbnail project
        </div>
      </div>
    );
  }

  const currentImage = safeImages[activeIndex];

  return (
    <div className="mb-6 overflow-hidden rounded-xl border border-white/10 bg-gray-900/70 aspect-video relative">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentImage}
          src={currentImage}
          alt={`Thumbnail ${title} ${activeIndex + 1}`}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.08, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </AnimatePresence>

      <motion.div
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-amber-200/20"
        animate={{ opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="pointer-events-none absolute top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{ x: ['-140%', '350%'] }}
        transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
      />

      {safeImages.length > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/45 px-2 py-1 backdrop-blur-sm">
          {safeImages.map((image, index) => (
            <span
              key={image}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === activeIndex ? 'w-5 bg-white' : 'w-1.5 bg-white/45'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
