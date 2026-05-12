import Image from "next/image";

export default function ServiceCard({ image, alt, title, desc, href }) {
  return (
    <div className="bg-white flex-shrink-0 w-[480px] min-h-[650px] flex flex-col rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.06)] border border-[#d8e4f4] snap-start">
      {/* Card Image — large, fills top ~55% */}
      <div className="w-full h-[350px] overflow-hidden">
        <Image
          src={image}
          alt={alt}
          width={600}
          height={500}
          className="object-cover w-full h-full"
        />
      </div>

      {/* Card Body */}
      <div className="px-7 pt-8 pb-10 flex flex-col flex-1">
        <h3 className="text-[32px] font-bold text-[#1a1f2e] mb-4 leading-tight">
          {title}
        </h3>
        <p className="text-[16px] leading-[1.65] text-[#5a5f6e] mb-8 flex-1">
          {desc}
        </p>
        <a
          href={href}
          className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#1a1f2e] no-underline hover:gap-3 transition-all"
        >
          Learn More <span className="text-[20px] leading-none font-bold">›</span>
        </a>
      </div>
    </div>
  );
}
