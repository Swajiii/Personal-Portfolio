import Image from "next/image";

export type Photo = {
  src?: string;
  alt: string;
};

export default function GallerySlide({ src, alt }: Photo) {
  return (
    <div className="relative grid aspect-[4/3] place-items-center border-2 border-line bg-surface md:aspect-[16/10]">
      {src ? (
        <Image key={src} src={src} alt={alt} fill sizes="(min-width: 768px) 800px, 100vw" className="object-contain" />
      ) : (
        <span className="border-2 border-dashed border-line px-4 py-2.5 font-mono text-[13px] tracking-[0.1em] text-muted uppercase">
          {alt}
        </span>
      )}
    </div>
  );
}
