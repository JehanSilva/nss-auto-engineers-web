'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SparePart, partSlug } from '@/services/spareParts';
import { contact } from '@/data/contact';
import NoPartImage from './NoPartImage';
import AddToCartButton from './cart/AddToCartButton';

// True when all four corners are white or transparent, i.e. a cut-out product image.
// Anything else is a normal photo, which looks better filling the whole tile.
function hasPlainBackground(img: HTMLImageElement) {
  try {
    const size = 24;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return true;
    ctx.drawImage(img, 0, 0, size, size);
    const last = size - 1;
    return [[0, 0], [last, 0], [0, last], [last, last]].every(([x, y]) => {
      const [r, g, b, a] = ctx.getImageData(x, y, 1, 1).data;
      return a < 20 || Math.min(r, g, b) >= 240;
    });
  } catch {
    return true;
  }
}

export default function SparePartCard({ part }: { part: SparePart }) {
  const [isLoading, setIsLoading] = useState(true);
  const [broken, setBroken] = useState(false);
  const [fillTile, setFillTile] = useState(false);
  const outOfStock = part.stock_quantity < 1;
  const href = `/spare-parts/${partSlug(part)}`;

  const askUrl = `${contact.whatsappUrl}?text=${encodeURIComponent(
    `Hi NSS Auto Engineers, I'm interested in this part:\n${part.name} (Part #: ${part.part_number})\nIs it available?`
  )}`;

  return (
    <div className="animate-fade-up bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col group h-full">
      <Link href={href} className="relative block aspect-[4/3] w-full bg-white overflow-hidden">
        {outOfStock && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded shadow-md z-10">
            Out of Stock
          </div>
        )}
        {part.stock_quantity === 1 && (
          <div className="absolute top-2 right-2 bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded shadow-sm z-10">
            Only 1 left
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading && part.image && !broken && (
          <div className="absolute inset-0 bg-gray-100 animate-pulse z-0" />
        )}

        {part.image && !broken ? (
          <Image
            src={part.image}
            alt={part.name || part.part_number}
            fill
            crossOrigin="anonymous"
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 260px"
            className={`transition duration-500 group-hover:scale-105 ${
              fillTile ? 'object-cover' : 'object-contain p-3 sm:p-4'
            } ${
              isLoading ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
            } ${outOfStock ? 'grayscale' : ''}`}
            onError={() => setBroken(true)}
            onLoad={(e) => {
              setFillTile(!hasPlainBackground(e.currentTarget));
              setIsLoading(false);
            }}
          />
        ) : (
          <NoPartImage />
        )}
      </Link>

      <div className="p-3 sm:p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-sm sm:text-base mb-1 text-gray-800 group-hover:text-accent transition-colors">
          <Link href={href}>{part.name}</Link>
        </h3>
        <p className="text-xs sm:text-sm text-gray-500">Part #: {part.part_number}</p>

        <div className="flex-grow mb-3" />

        <Link
          href={href}
          className="mb-2 inline-flex items-center justify-center w-full py-2 rounded-full text-xs sm:text-sm font-semibold border-2 border-accent text-accent hover:bg-accent hover:text-white transition-colors"
        >
          View Details
        </Link>
        <div className="mb-2">
          <AddToCartButton part={part} compact />
        </div>
        <a
          href={askUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-2 w-full py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
            outOfStock
              ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              : 'bg-[#25d366] text-white hover:opacity-90'
          }`}
        >
          {outOfStock ? 'Check Availability' : 'Ask on WhatsApp'}
        </a>
      </div>
    </div>
  );
}
