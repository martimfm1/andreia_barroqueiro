"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";
import type { GalleryItem } from "@/lib/business";

type GalleryProps = {
  items: GalleryItem[];
};

export function Gallery({ items }: GalleryProps) {
  const visibleItems = useMemo(() => items.filter((item) => item.visible), [items]);
  const categories = useMemo(
    () => ["Todas", ...Array.from(new Set(visibleItems.map((item) => item.category)))],
    [visibleItems]
  );
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [activeId, setActiveId] = useState<string | null>(null);

  const filteredItems = visibleItems.filter(
    (item) => activeCategory === "Todas" || item.category === activeCategory
  );
  const photoItems = filteredItems.filter((item) => item.imageSrc);
  const activeIndex = photoItems.findIndex((item) => item.id === activeId);
  const activeItem = activeIndex >= 0 ? photoItems[activeIndex] : null;

  useEffect(() => {
    if (!activeItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
      if (event.key === "ArrowLeft" && photoItems.length > 1) {
        const previous = (activeIndex - 1 + photoItems.length) % photoItems.length;
        setActiveId(photoItems[previous].id);
      }
      if (event.key === "ArrowRight" && photoItems.length > 1) {
        const next = (activeIndex + 1) % photoItems.length;
        setActiveId(photoItems[next].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItem, activeIndex, photoItems]);

  const changeCategory = (category: string) => {
    setActiveCategory(category);
    setActiveId(null);
  };

  const movePhoto = (direction: -1 | 1) => {
    if (activeIndex < 0 || photoItems.length < 2) return;
    const next = (activeIndex + direction + photoItems.length) % photoItems.length;
    setActiveId(photoItems[next].id);
  };

  return (
    <div className="gallery-module">
      <div className="gallery-filters" role="group" aria-label="Filtrar galeria por categoria">
        {categories.map((category) => (
          <button
            className={"gallery-filter" + (activeCategory === category ? " gallery-filter--active" : "")}
            type="button"
            key={category}
            aria-pressed={activeCategory === category}
            onClick={() => changeCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <p className="gallery-results" aria-live="polite" aria-atomic="true">{photoItems.length} {photoItems.length === 1 ? "fotografia disponível" : "fotografias disponíveis"}</p>

      <div className="gallery-grid" aria-live="polite">
        {filteredItems.map((item, index) => (
          item.imageSrc ? (
            <button
              className="gallery-photo"
              type="button"
              key={item.id}
              onClick={() => setActiveId(item.id)}
              aria-label={"Ver fotografia: " + item.title}
            >
              <Image
                src={item.imageSrc}
                alt={item.alt}
                fill
                sizes="(max-width: 620px) 45vw, (max-width: 1100px) 45vw, 25vw"
                className="gallery-photo__image"
              />
              <span className="gallery-photo__label">{item.category}</span>
            </button>
          ) : (
            <div className={"gallery-placeholder gallery-placeholder--" + ((index % 2) + 1)} key={item.id}>
              <span className="gallery-placeholder__number">{item.number}</span>
              <div className="gallery-placeholder__center">
                <Sparkles size={22} strokeWidth={1.2} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
              </div>
              <span className="gallery-placeholder__status">PORTFÓLIO EM PREPARAÇÃO</span>
            </div>
          )
        ))}
      </div>

      {filteredItems.length === 0 ? (
        <p className="gallery-empty">Ainda não existem fotografias nesta categoria.</p>
      ) : null}

      {activeItem ? (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={"Fotografia: " + activeItem.title}>
          <button
            className="gallery-lightbox__close"
            type="button"
            onClick={() => setActiveId(null)}
            aria-label="Fechar fotografia"
          >
            <X size={24} />
          </button>
          {photoItems.length > 1 ? (
            <button
              className="gallery-lightbox__previous"
              type="button"
              onClick={() => movePhoto(-1)}
              aria-label="Fotografia anterior"
            >
              <ChevronLeft size={27} />
            </button>
          ) : null}
          <div className="gallery-lightbox__content">
            <div className="gallery-lightbox__stage">
              <Image
                src={activeItem.imageSrc as string}
                alt={activeItem.alt}
                fill
                sizes="90vw"
                className="gallery-lightbox__image"
                priority
              />
            </div>
            <p>{activeItem.title}</p>
          </div>
          {photoItems.length > 1 ? (
            <button
              className="gallery-lightbox__next"
              type="button"
              onClick={() => movePhoto(1)}
              aria-label="Fotografia seguinte"
            >
              <ChevronRight size={27} />
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
