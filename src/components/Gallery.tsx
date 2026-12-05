import { Button, Modal, Tabs } from "@heroui/react";
import { useEffect, useState } from "react";
import { PHOTOS, photoSrc, type Photo, type PhotoCategory } from "../content/photos";
import { useI18n } from "./I18nContext";
import { ArrowIcon } from "./icons";
import "./gallery.css";

const CATEGORIES: PhotoCategory[] = ["basketball", "life"];

/**
 * Photo gallery (FR-09): HeroUI Tabs switch between "Basketball" and "Life",
 * a click opens the photo in a HeroUI Modal with previous/next buttons and
 * arrow-key navigation. Thumbnails are 640 px WebP, loaded lazily.
 */
export function Gallery() {
  const { t } = useI18n();
  const l = t.life;
  const available = CATEGORIES.filter((c) => PHOTOS.some((p) => p.category === c));
  const [category, setCategory] = useState<PhotoCategory>(available[0] ?? "basketball");
  const [index, setIndex] = useState<number | null>(null);

  const list = PHOTOS.filter((p) => p.category === category);
  const current = index === null ? undefined : list[index];
  const step = (delta: number) => setIndex((i) => (i === null ? i : (i + delta + list.length) % list.length));

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- step only depends on list length
  }, [index, list.length]);

  if (available.length === 0) return null;

  const caption = (p: Photo) => l.captions[p.id];
  const grid = (c: PhotoCategory) => (
    <ul className="columns-2 gap-4 md:columns-3 [&>li]:mb-4">
      {PHOTOS.filter((p) => p.category === c).map((photo, i) => (
        <li key={photo.id} className="break-inside-avoid">
          <button
            type="button"
            onClick={() => setIndex(i)}
            className="photo-tile group relative block w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]"
          >
            <img
              src={photoSrc(photo.id, 640)}
              width={photo.width}
              height={photo.height}
              alt={caption(photo)}
              loading="lazy"
              decoding="async"
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span
              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 text-left text-sm text-white"
              aria-hidden="true"
            >
              {caption(photo)}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="gallery-title" className="mt-16">
      <h2 id="gallery-title" className="mb-2 text-2xl font-semibold tracking-tight sm:text-3xl">
        {l.galleryTitle}
      </h2>
      <p className="mb-6 text-[var(--muted)]">{l.galleryIntro}</p>

      {available.length > 1 ? (
        <Tabs
          selectedKey={category}
          onSelectionChange={(key) => {
            setCategory(key as PhotoCategory);
            setIndex(null);
          }}
        >
          <Tabs.ListContainer className="mb-6">
            <Tabs.List aria-label={l.galleryTitle}>
              {available.map((c) => (
                <Tabs.Tab key={c} id={c}>
                  {l.galleryTabs[c]}
                  <span className="ml-1.5 text-[var(--muted)]">{PHOTOS.filter((p) => p.category === c).length}</span>
                  <Tabs.Indicator />
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.ListContainer>
          {available.map((c) => (
            <Tabs.Panel key={c} id={c}>
              {grid(c)}
            </Tabs.Panel>
          ))}
        </Tabs>
      ) : (
        grid(category)
      )}

      <Modal.Backdrop variant="blur" isOpen={current !== undefined} onOpenChange={(open) => !open && setIndex(null)}>
        <Modal.Container size="lg">
          <Modal.Dialog aria-label={current ? caption(current) : l.galleryTitle} className="overflow-hidden p-0">
            <Modal.CloseTrigger aria-label={t.ui.photoClose} />
            {current && index !== null && (
              <>
                <Modal.Body className="m-0 p-0">
                  <img
                    src={photoSrc(current.id, 1600)}
                    width={current.width}
                    height={current.height}
                    alt={caption(current)}
                    className="max-h-[75dvh] w-full bg-black object-contain"
                  />
                </Modal.Body>
                <Modal.Footer className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <p className="font-medium">{caption(current)}</p>
                    <p className="text-sm text-[var(--muted)]" aria-live="polite">
                      {t.ui.photoCount.replace("{n}", String(index + 1)).replace("{total}", String(list.length))}
                    </p>
                  </div>
                  {list.length > 1 && (
                    <div className="flex shrink-0 gap-2">
                      <Button isIconOnly variant="secondary" aria-label={t.ui.photoPrev} onPress={() => step(-1)}>
                        <ArrowIcon className="rotate-180" />
                      </Button>
                      <Button isIconOnly variant="secondary" aria-label={t.ui.photoNext} onPress={() => step(1)}>
                        <ArrowIcon />
                      </Button>
                    </div>
                  )}
                </Modal.Footer>
              </>
            )}
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </section>
  );
}
