import { getGalleryPhotos } from "@/lib/getGalleryPhotos";
import type { Photo } from "./GallerySlide";
import GalleryViewer from "./GalleryViewer";

const emptySlides: Photo[] = [{ alt: "Photo 1" }, { alt: "Photo 2" }, { alt: "Photo 3" }];

export default function Gallery() {
  const photos = getGalleryPhotos();

  return (
    <section id="gallery" className="scroll-mt-14 bg-bg">
      <div className="mx-auto max-w-[1080px] px-4 py-14 md:py-18">
        <h2 className="mb-10 text-[clamp(32px,6vw,56px)] leading-[1.05] font-bold tracking-[-0.02em] text-balance">
          Gallery
        </h2>
        <GalleryViewer photos={photos.length > 0 ? photos : emptySlides} />
      </div>
    </section>
  );
}
