import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { getAsset } from '../../config/assets';

interface SmartImageProps {
  assetKey: string;
  altOverride?: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  aspectClass?: string;
}

/**
 * Resilient image component powered by centralized `src/config/assets.ts`.
 * Prevents broken-image layouts with a styled brand fallback container.
 */
export const SmartImage: React.FC<SmartImageProps> = ({
  assetKey,
  altOverride,
  className = '',
  containerClassName = '',
  priority = false,
  aspectClass = '',
}) => {
  const asset = getAsset(assetKey);
  const [hasError, setHasError] = useState(false);

  const altText = altOverride || asset.alt;

  return (
    <div
      className={`relative overflow-hidden bg-[#17171E] ${aspectClass} ${containerClassName}`}
    >
      {!hasError ? (
        <img
          src={asset.src}
          alt={altText}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${className}`}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
          style={{
            background:
              'linear-gradient(135deg, rgba(240,0,22,0.16), rgba(192,0,114,0.16), rgba(101,0,128,0.2), rgba(16,45,145,0.25))',
          }}
        >
          <ImageIcon className="w-8 h-8 text-white/50 mb-2" aria-hidden="true" />
          <span className="text-xs font-medium text-white/75 max-w-[180px] leading-snug">
            {altText}
          </span>
        </div>
      )}
    </div>
  );
};
