import { useSyncExternalStore, type CSSProperties } from "react";
import { homeGalleryItems } from "../data/photos";
import { imageSrcSet, imageUrl } from "../lib/images";
import "./homegallery.css";

const photoCount = homeGalleryItems.length;
const hasExtraPhotos = photoCount > 10;

function subscribeToResize(onResize: () => void) {
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}

function getDesktopRowCount() {
  return Math.ceil(photoCount / 5);
}

function getRowCount() {
  if (window.innerWidth <= 620) return Math.max(1, Math.floor(photoCount / 2));
  if (window.innerWidth <= 900) return hasExtraPhotos ? 4 : Math.min(3, photoCount);
  return getDesktopRowCount();
}

export default function HomeGallery() {
  const rowCount = useSyncExternalStore(subscribeToResize, getRowCount, getDesktopRowCount);
  if (photoCount === 0) return null;

  const photosPerRow = Math.floor(photoCount / rowCount);
  const extraPhotos = photoCount % rowCount;
  const rows = Array.from({ length: rowCount }, (_, index) => {
    const start = index * photosPerRow + Math.min(index, extraPhotos);
    const length = photosPerRow + (index < extraPhotos ? 1 : 0);
    return homeGalleryItems.slice(start, start + length);
  });

  return (
    <section
      className={`section home-gallery${hasExtraPhotos ? " home-gallery--expanded" : ""}`}
      aria-label="Photo gallery"
    >
      <div className="container">
        <div className="home-gallery__grid">
          {rows.map((row) => (
            <ul className="home-gallery__row" key={row[0].src} role="list">
              {row.map((photo) => (
                <li
                  key={photo.src}
                  className="home-gallery__item"
                  style={{ "--ratio": photo.width / photo.height } as CSSProperties}
                >
                  <figure className="home-gallery__photo">
                    <img
                      src={imageUrl(photo.src)}
                      srcSet={imageSrcSet(photo.sources)}
                      sizes="auto, (max-width: 620px) 54vw, 365px"
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
