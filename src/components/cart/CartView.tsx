'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, Minus, Plus, ShoppingCart, Trash2, Truck } from 'lucide-react';
import { contact } from '@/data/contact';
import { useCart, type CartItem } from './CartContext';

const DISTRICTS = [
  'Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha', 'Hambantota',
  'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar', 'Matale',
  'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 'Polonnaruwa', 'Puttalam', 'Ratnapura',
  'Trincomalee', 'Vavuniya',
];

interface DeliveryDetails {
  name: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  district: string;
  postalCode: string;
  notes: string;
}

const EMPTY: DeliveryDetails = {
  name: '', phone: '', address1: '', address2: '', city: '', district: '', postalCode: '', notes: '',
};

const fee = `Rs. ${contact.deliveryFee.toLocaleString('en-LK')}`;

function buildMessage(items: CartItem[], d: DeliveryDetails): string {
  const lines = [
    'Hi NSS Auto Engineers, I would like to place a delivery order.',
    '',
    '*Order*',
    ...items.map(
      (i, n) =>
        `${n + 1}. ${i.name} (Part #: ${i.part_number}) x ${i.qty}${i.outOfStock ? ' [out of stock - please source]' : ''}`
    ),
    '',
    '*Delivery details*',
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `Address: ${[d.address1, d.address2].filter(Boolean).join(', ')}`,
    `City: ${d.city}`,
    `District: ${d.district}`,
    ...(d.postalCode ? [`Postal code: ${d.postalCode}`] : []),
    ...(d.notes ? [`Notes: ${d.notes}`] : []),
    '',
    `Delivery charge: ${fee}`,
    `Estimated delivery: ${contact.deliveryTime}`,
    'Please confirm the part prices and the total.',
  ];
  return lines.join('\n');
}

export default function CartView() {
  const { items, count, ready, setQty, remove, clear } = useCart();
  const [showForm, setShowForm] = useState(false);
  const [details, setDetails] = useState<DeliveryDetails>(EMPTY);
  const [sent, setSent] = useState(false);

  const field = (key: keyof DeliveryDetails) => ({
    value: details[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setDetails((d) => ({ ...d, [key]: e.target.value })),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `${contact.whatsappUrl}?text=${encodeURIComponent(buildMessage(items, details))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    clear();
    setDetails(EMPTY);
    setShowForm(false);
    setSent(true);
  };

  if (!ready) {
    return <div className="h-48 rounded-xl bg-white border border-gray-100 animate-pulse" />;
  }

  if (sent) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-8 text-center max-w-lg mx-auto">
        <CheckCircle2 size={48} className="text-green-600 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-gray-900 mb-2">Order sent to WhatsApp</h2>
        <p className="text-gray-600 mb-6">
          Press send in WhatsApp to finish your order. We&apos;ll reply to confirm prices and the total. Delivery takes{' '}
          {contact.deliveryTime}.
        </p>
        <Link
          href="/spare-parts"
          className="inline-flex items-center justify-center bg-accent text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-dark transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-8 text-center max-w-lg mx-auto">
        <ShoppingCart size={48} className="text-gray-300 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-600 mb-6">Browse our spare parts and add the ones you need.</p>
        <Link
          href="/spare-parts"
          className="inline-flex items-center justify-center bg-accent text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-dark transition-colors"
        >
          Browse Spare Parts
        </Link>
      </div>
    );
  }

  const inputClass =
    'w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20';
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1';

  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-6 items-start">
      {/* Items */}
      <ul className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-100">
        {items.map((item) => (
          <li key={item.id} className="flex gap-4 p-4">
            <Link href={`/spare-parts/${item.slug}`} className="relative w-20 h-20 shrink-0 bg-gray-50 rounded-lg overflow-hidden">
              {item.image ? (
                <Image src={item.image} alt={item.name} fill sizes="80px" className="object-contain p-1" />
              ) : (
                <span className="flex items-center justify-center h-full text-[10px] text-gray-400">No image</span>
              )}
            </Link>
            <div className="flex-1 min-w-0">
              <Link href={`/spare-parts/${item.slug}`} className="font-semibold text-gray-900 hover:text-accent line-clamp-2">
                {item.name}
              </Link>
              <p className="text-sm text-gray-500">Part #: {item.part_number}</p>
              {item.outOfStock && (
                <span className="inline-block mt-1 text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                  Out of stock: we&apos;ll get it for you
                </span>
              )}
              <div className="flex items-center justify-between mt-3">
                <div className="inline-flex items-center border border-gray-300 rounded-full">
                  <button
                    type="button"
                    onClick={() => setQty(item.id, item.qty - 1)}
                    className="p-2 text-gray-600 hover:text-accent"
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold" aria-live="polite">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty(item.id, item.qty + 1)}
                    className="p-2 text-gray-600 hover:text-accent"
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => remove(item.id)}
                  className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-red-600"
                >
                  <Trash2 size={16} /> Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Summary + form */}
      <div className="bg-white rounded-xl border border-gray-100 p-5 lg:sticky lg:top-28">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-gray-600">Items</dt>
            <dd className="font-semibold">{count}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-600">Parts total</dt>
            <dd className="text-gray-500">Confirmed on WhatsApp</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-600">Delivery charge</dt>
            <dd className="font-semibold">{fee}</dd>
          </div>
          <div className="flex justify-between border-t border-gray-100 pt-2">
            <dt className="font-semibold text-gray-900">Total</dt>
            <dd className="font-semibold text-gray-900">Parts + {fee}</dd>
          </div>
        </dl>
        <p className="flex items-start gap-2 mt-4 text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
          <Truck size={18} className="text-accent shrink-0" />
          Delivery takes {contact.deliveryTime}.
        </p>

        {!showForm ? (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="w-full mt-5 bg-accent text-white py-3 rounded-full font-semibold hover:bg-accent-dark transition-colors"
          >
            Buy
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            <h3 className="font-semibold text-gray-900">Delivery Details</h3>
            <div>
              <label htmlFor="d-name" className={labelClass}>Full name</label>
              <input id="d-name" required autoComplete="name" className={inputClass} {...field('name')} />
            </div>
            <div>
              <label htmlFor="d-phone" className={labelClass}>Phone number</label>
              <input
                id="d-phone"
                type="tel"
                required
                autoComplete="tel"
                pattern="[0-9+ \-]{9,16}"
                title="Enter a Sri Lankan phone number, e.g. 071 234 5678"
                placeholder="07X XXX XXXX"
                className={inputClass}
                {...field('phone')}
              />
            </div>
            <div>
              <label htmlFor="d-addr1" className={labelClass}>Address</label>
              <input id="d-addr1" required autoComplete="address-line1" placeholder="House no. and street" className={inputClass} {...field('address1')} />
            </div>
            <div>
              <label htmlFor="d-addr2" className={labelClass}>Address line 2 <span className="text-gray-400">(optional)</span></label>
              <input id="d-addr2" autoComplete="address-line2" className={inputClass} {...field('address2')} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="d-city" className={labelClass}>City</label>
                <input id="d-city" required autoComplete="address-level2" className={inputClass} {...field('city')} />
              </div>
              <div>
                <label htmlFor="d-postal" className={labelClass}>Postal code <span className="text-gray-400">(optional)</span></label>
                <input id="d-postal" inputMode="numeric" autoComplete="postal-code" className={inputClass} {...field('postalCode')} />
              </div>
            </div>
            <div>
              <label htmlFor="d-district" className={labelClass}>District</label>
              <select id="d-district" required className={inputClass} {...field('district')}>
                <option value="">Select district</option>
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="d-notes" className={labelClass}>Notes <span className="text-gray-400">(optional)</span></label>
              <textarea id="d-notes" rows={2} placeholder="Landmark, vehicle model, etc." className={inputClass} {...field('notes')} />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#25d366] text-white py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
            >
              <Image src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="" width={18} height={18} />
              Send Order on WhatsApp
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="w-full text-sm text-gray-500 hover:text-gray-800">
              Cancel
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
