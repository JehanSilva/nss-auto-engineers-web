import Image from 'next/image';

/** Faded logo shown in place of a missing part photo; fills its parent */
export default function NoPartImage() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-white p-3 text-center">
      <div className="flex w-full flex-col items-center opacity-50">
        <Image src="/assets/logo.png" alt="" width={771} height={324} sizes="160px" className="h-auto w-1/2 max-w-40" />
        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wide text-accent">
          NSS Auto Engineers
        </span>
      </div>
      <span className="mt-2 text-xs sm:text-sm text-gray-500 opacity-70 blur-[0.6px]">No Image Available</span>
    </div>
  );
}
