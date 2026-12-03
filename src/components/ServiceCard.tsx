import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";

interface ServiceCardProps {
  href: string;
  title: string;
  desc: string;
  image?: string;
}

export default function ServiceCard({ href, title, desc, image }: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col h-full bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <div className="h-32 md:h-40 w-full relative overflow-hidden bg-red-50 flex items-center justify-center">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <Wrench size={44} className="text-accent" aria-hidden="true" />
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-base md:text-lg font-bold mb-1.5 text-gray-900 group-hover:text-accent transition-colors">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
        <span className="mt-auto pt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent">
          Learn more <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}
