
import { useEffect } from 'react';

export const useImagePreloader = (imageSources: string[]) => {
  useEffect(() => {
    const preloadImages = () => {
      imageSources.forEach((src) => {
        if (src) {
          const img = new Image();
          img.src = src;
        }
      });
    };

    // Preload images after a short delay to not block initial render
    const timeoutId = setTimeout(preloadImages, 100);

    return () => clearTimeout(timeoutId);
  }, [imageSources]);
};
