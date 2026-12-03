import Image from "next/image";

export default function ProjectImage({ src, name }: { src?: string; name: string }) {
  return (
    <div className="relative grid aspect-[16/10] place-items-center border-b-2 border-line">
      {src ? (
        <Image
          src={src}
          alt={`Screenshot of ${name}`}
          fill
          sizes="(min-width: 1024px) 360px, 100vw"
          className="object-cover"
        />
      ) : (
        <span className="border-2 border-dashed border-line px-4 py-2.5 font-mono text-[13px] tracking-[0.1em] text-muted uppercase">
          Screenshot
        </span>
      )}
    </div>
  );
}
