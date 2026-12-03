'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Lock,
  MapPin,
  Minus,
  NotebookPen,
  Plus,
  ShoppingCart,
  Trash2,
  Truck,
  User,
} from 'lucide-react';
import { contact } from '@/data/contact';
import { trackEvent } from '@/lib/analytics';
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
  altPhone: string;
  address1: string;
  address2: string;
  city: string;
  district: string;
  postalCode: string;
  vehicle: string;
  notes: string;
}

type Errors = Partial<Record<keyof DeliveryDetails, string>>;

const EMPTY: DeliveryDetails = {
  name: '', phone: '', altPhone: '', address1: '', address2: '', city: '', district: '', postalCode: '', vehicle: '', notes: '',
};

// Field order used to focus the first invalid field
const FIELD_ORDER: (keyof DeliveryDetails)[] = [
  'name', 'phone', 'altPhone', 'address1', 'address2', 'city', 'district', 'postalCode', 'vehicle', 'notes',
];

/** Sri Lankan number: 0XXXXXXXXX, +94XXXXXXXXX or 0094XXXXXXXXX (spaces/dashes allowed) */
function isValidPhone(value: string): boolean {
  return /^(?:\+94|0094|0)\d{9}$/.test(value.replace(/[\s-]/g, ''));
}

function validate(d: DeliveryDetails): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!d.phone.trim()) e.phone = 'Please enter a phone number we can reach you on.';
  else if (!isValidPhone(d.phone)) e.phone = 'Enter a valid Sri Lankan number, e.g. 071 234 5678.';
  if (d.altPhone.trim() && !isValidPhone(d.altPhone)) e.altPhone = 'Enter a valid Sri Lankan number, e.g. 071 234 5678.';
  if (d.address1.trim().length < 3) e.address1 = 'Please enter your house number and street.';
  if (!d.city.trim()) e.city = 'Please enter your city or town.';
  if (!d.district) e.district = 'Please select your district.';
  if (d.postalCode.trim() && !/^\d{5}$/.test(d.postalCode.trim())) e.postalCode = 'Postal codes have 5 digits.';
  return e;
}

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
    `Name: ${d.name.trim()}`,
    `Phone: ${d.phone.trim()}`,
    ...(d.altPhone.trim() ? [`Other phone: ${d.altPhone.trim()}`] : []),
    `Address: ${[d.address1, d.address2].map((s) => s.trim()).filter(Boolean).join(', ')}`,
    `City: ${d.city.trim()}`,
    `District: ${d.district}`,
    ...(d.postalCode.trim() ? [`Postal code: ${d.postalCode.trim()}`] : []),
    ...(d.vehicle.trim() ? [`Vehicle: ${d.vehicle.trim()}`] : []),
    ...(d.notes.trim() ? [`Notes: ${d.notes.trim()}`] : []),
    '',
    `Estimated delivery: ${contact.deliveryTime}`,
    'Please confirm the part prices, any delivery charges and the total.',
  ];
  return lines.join('\n');
}

function Thumb({ item, size }: { item: CartItem; size: 'sm' | 'md' }) {
  const [broken, setBroken] = useState(false);
  const box = size === 'md' ? 'w-20 h-20' : 'w-12 h-12';
  return (
    <span className={`relative ${box} shrink-0 bg-gray-50 rounded-lg overflow-hidden border border-gray-100`}>
      {item.image && !broken ? (
        <Image
          src={item.image}
          alt=""
          fill
          sizes="80px"
          className="object-contain p-1"
          onError={() => setBroken(true)}
        />
      ) : (
        <span className="flex items-center justify-center h-full text-gray-300">
          <ShoppingCart size={size === 'md' ? 24 : 16} />
        </span>
      )}
    </span>
  );
}

function Field({
  id,
  label,
  optional,
  error,
  hint,
  className = '',
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
        {optional ? (
          <span className="ml-1 font-normal text-gray-400">(optional)</span>
        ) : (
          <span className="ml-0.5 text-accent" aria-hidden="true">*</span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-gray-500">{hint}</p>
      ) : null}
    </div>
  );
}

function SectionTitle({ icon: Icon, step, children }: { icon: typeof User; step: number; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="flex items-center justify-center w-9 h-9 rounded-full bg-accent/10 text-accent">
        <Icon size={18} />
      </span>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">Step {step}</p>
        <h3 className="font-semibold text-gray-900 leading-tight">{children}</h3>
      </div>
    </div>
  );
}

export default function CartView() {
  const { items, count, ready, setQty, remove, clear } = useCart();
  const [checkout, setCheckout] = useState(false);
  const [details, setDetails] = useState<DeliveryDetails>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const field = (key: keyof DeliveryDetails) => ({
    id: `d-${key}`,
    name: key,
    value: details[key],
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `d-${key}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const next = { ...details, [key]: e.target.value };
      setDetails(next);
      // After the first submit attempt, re-check as the customer fixes things
      if (submitted) setErrors(validate(next));
    },
    onBlur: () => {
      if (submitted) setErrors(validate(details));
    },
    className: `w-full rounded-lg border bg-white px-3.5 py-2.5 text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:ring-2 ${
      errors[key]
        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
        : 'border-gray-300 hover:border-gray-400 focus:border-accent focus:ring-accent/20'
    }`,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validate(details);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((k) => found[k]);
    if (firstInvalid) {
      document.getElementById(`d-${firstInvalid}`)?.focus();
      return;
    }
    const url = `${contact.whatsappUrl}?text=${encodeURIComponent(buildMessage(items, details))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    trackEvent('whatsapp_order', { item_count: count, page_path: window.location.pathname });
    clear();
    setDetails(EMPTY);
    setErrors({});
    setSubmitted(false);
    setCheckout(false);
    setSent(true);
    scrollTop();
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

  const errorCount = Object.keys(errors).length;

  const sendButton = (
    <button
      type="submit"
      form="delivery-form"
      className="w-full inline-flex items-center justify-center gap-2 bg-[#25d366] text-white py-3.5 rounded-full font-semibold shadow-sm hover:opacity-90 transition-opacity"
    >
      <Image src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="" width={20} height={20} />
      Send Order on WhatsApp
    </button>
  );

  return (
    <div ref={topRef} className="scroll-mt-28">
      {/* Progress */}
      <ol className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-medium mb-6">
        {['Cart', 'Delivery details', 'Confirm on WhatsApp'].map((label, i) => {
          const active = checkout ? i <= 1 : i === 0;
          return (
            <li key={label} className="flex items-center gap-2 sm:gap-3">
              {i > 0 && <span className={`h-px w-4 sm:w-8 ${active ? 'bg-accent' : 'bg-gray-300'}`} />}
              <span className={`flex items-center gap-1.5 ${active ? 'text-gray-900' : 'text-gray-400'}`}>
                <span
                  className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                    active ? 'bg-accent text-white' : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {i + 1}
                </span>
                <span className={i === 2 ? 'hidden sm:inline' : ''}>{label}</span>
              </span>
            </li>
          );
        })}
      </ol>

      <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
        {/* Main column */}
        <div className="space-y-6 min-w-0">
          {!checkout ? (
            <ul className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-100">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 p-4">
                  <Link href={`/spare-parts/${item.slug}`} aria-label={item.name}>
                    <Thumb item={item} size="md" />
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
          ) : (
            <form id="delivery-form" noValidate onSubmit={handleSubmit} className="space-y-6">
              {submitted && errorCount > 0 && (
                <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  Please fix the {errorCount === 1 ? 'highlighted field' : `${errorCount} highlighted fields`} below.
                </div>
              )}

              <fieldset className="bg-white rounded-xl border border-gray-100 p-5 sm:p-6">
                <legend className="sr-only">Contact details</legend>
                <SectionTitle icon={User} step={1}>Contact details</SectionTitle>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field id="d-name" label="Full name" error={errors.name} className="sm:col-span-2">
                    <input {...field('name')} autoComplete="name" placeholder="e.g. Kamal Perera" />
                  </Field>
                  <Field id="d-phone" label="Phone number" error={errors.phone} hint="We'll call or WhatsApp this number to confirm.">
                    <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="071 234 5678" />
                  </Field>
                  <Field id="d-altPhone" label="Other phone" optional error={errors.altPhone}>
                    <input {...field('altPhone')} type="tel" inputMode="tel" placeholder="In case we can't reach you" />
                  </Field>
                </div>
              </fieldset>

              <fieldset className="bg-white rounded-xl border border-gray-100 p-5 sm:p-6">
                <legend className="sr-only">Delivery address</legend>
                <SectionTitle icon={MapPin} step={2}>Delivery address</SectionTitle>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field id="d-address1" label="Address" error={errors.address1} className="sm:col-span-2">
                    <input {...field('address1')} autoComplete="address-line1" placeholder="House no. and street" />
                  </Field>
                  <Field id="d-address2" label="Address line 2" optional className="sm:col-span-2">
                    <input {...field('address2')} autoComplete="address-line2" placeholder="Apartment, lane, nearby landmark" />
                  </Field>
                  <Field id="d-city" label="City / Town" error={errors.city}>
                    <input {...field('city')} autoComplete="address-level2" placeholder="e.g. Ja-Ela" />
                  </Field>
                  <Field id="d-district" label="District" error={errors.district}>
                    <div className="relative">
                      <select
                        {...field('district')}
                        autoComplete="address-level1"
                        className={`${field('district').className} appearance-none pr-10 [&>option]:text-gray-900 ${details.district ? '' : 'text-gray-400'}`}
                      >
                        <option value="">Select district</option>
                        {DISTRICTS.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                      <ChevronDown size={18} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </Field>
                  <Field id="d-postalCode" label="Postal code" optional error={errors.postalCode}>
                    <input {...field('postalCode')} inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="e.g. 11350" />
                  </Field>
                </div>
              </fieldset>

              <fieldset className="bg-white rounded-xl border border-gray-100 p-5 sm:p-6">
                <legend className="sr-only">Extra details</legend>
                <SectionTitle icon={NotebookPen} step={3}>Anything else?</SectionTitle>
                <div className="grid gap-4">
                  <Field id="d-vehicle" label="Vehicle make, model & year" optional hint="Helps us double-check the parts fit your vehicle.">
                    <input {...field('vehicle')} placeholder="e.g. Toyota Axio 2012" />
                  </Field>
                  <Field id="d-notes" label="Notes" optional>
                    <textarea {...field('notes')} rows={3} placeholder="Delivery instructions, best time to call, etc." />
                  </Field>
                </div>
              </fieldset>

              {/* On small screens the summary sits below, so keep the send button with the form */}
              <div className="lg:hidden space-y-3">
                {sendButton}
                <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500">
                  <Lock size={12} /> Your details are only sent to us on WhatsApp.
                </p>
              </div>
            </form>
          )}
        </div>

        {/* Summary */}
        <aside className="bg-white rounded-xl border border-gray-100 p-5 lg:sticky lg:top-28">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>

          {checkout && (
            <ul className="space-y-3 mb-4 pb-4 border-b border-gray-100">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3">
                  <Thumb item={item} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.name}</p>
                    <p className="text-xs text-gray-500">
                      Qty {item.qty}
                      {item.outOfStock && <span className="text-amber-700"> · we&apos;ll source it</span>}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}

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
              <dt className="text-gray-600">Delivery</dt>
              <dd className="text-gray-500">Charges may apply</dd>
            </div>
          </dl>
          <p className="flex items-start gap-2 mt-4 text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
            <Truck size={18} className="text-accent shrink-0" />
            Delivery takes {contact.deliveryTime}.
          </p>

          {!checkout ? (
            <button
              type="button"
              onClick={() => {
                setCheckout(true);
                scrollTop();
              }}
              className="w-full mt-5 bg-accent text-white py-3 rounded-full font-semibold hover:bg-accent-dark transition-colors"
            >
              Buy
            </button>
          ) : (
            <div className="mt-5 space-y-3">
              <div className="hidden lg:block space-y-3">
                {sendButton}
                <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500">
                  <Lock size={12} /> Your details are only sent to us on WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCheckout(false);
                  scrollTop();
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft size={16} /> Back to cart
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
