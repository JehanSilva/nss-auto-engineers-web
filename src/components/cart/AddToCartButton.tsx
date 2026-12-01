'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, ShoppingCart } from 'lucide-react';
import type { SparePart } from '@/services/spareParts';
import { useCart } from './CartContext';

export default function AddToCartButton({ part, compact = false }: { part: SparePart; compact?: boolean }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2500);
    return () => clearTimeout(t);
  }, [added]);

  const base = compact
    ? 'w-full py-2.5 text-xs sm:text-sm'
    : 'px-6 py-3';

  return (
    <div className={compact ? 'w-full' : 'flex flex-col'}>
      <button
        type="button"
        onClick={() => {
          add(part);
          setAdded(true);
        }}
        className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors ${base} ${
          added ? 'bg-green-600 text-white' : 'bg-gray-900 text-white hover:bg-gray-700'
        }`}
      >
        {added ? <Check size={compact ? 16 : 18} /> : <ShoppingCart size={compact ? 16 : 18} />}
        {added ? 'Added to Cart' : 'Add to Cart'}
      </button>
      {added && !compact && (
        <Link href="/cart" className="mt-1.5 text-center text-sm font-semibold text-accent hover:underline">
          View cart →
        </Link>
      )}
    </div>
  );
}
