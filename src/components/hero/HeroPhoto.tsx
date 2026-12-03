import Image from "next/image";

type HeroPhotoProps = {
  src: string;
  initials: string;
  alt: string;
};

export default function HeroPhoto({ src, initials, alt }: HeroPhotoProps) {
  return (
    <div className="relative size-[200px] shrink-0 md:size-[260px]">
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={260}
          height={260}
          preload
          className="size-full rounded-full border-4 border-cyan object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="grid size-full place-items-center rounded-full border-4 border-cyan bg-bg text-6xl font-bold text-text md:text-7xl"
        >
          {initials}
        </div>
      )}
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 size-[30px] rounded-full border-4 border-bg bg-green"
      />
    </div>
  );
}
