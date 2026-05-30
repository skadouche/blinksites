import Image from 'next/image';

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export default function DeviceMockup({ src, alt, className = '', priority = false }: Props) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-bg-elev shadow-[0_30px_80px_-30px_rgba(0,82,255,0.45)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/5 bg-black/40 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <div className="ml-4 h-5 flex-1 rounded-md bg-white/[0.04]" />
      </div>
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
