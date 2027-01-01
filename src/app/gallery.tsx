"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useRef, useState } from "react";

export type Photo = { image: StaticImageData; alt: string };

export default function Gallery({ photos, title, archive = false }: {
  photos: Photo[];
  title: string;
  archive?: boolean;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState(0);
  const photo = photos[selected];

  function move(step: number) {
    setSelected((current) => (current + step + photos.length) % photos.length);
  }

  function open(index: number, button: HTMLButtonElement) {
    trigger.current = button;
    setSelected(index);
    dialog.current?.showModal();
  }

  return (
    <div className={archive ? "gallery archive" : "gallery"}>
      {!archive && (
        <button className="main-photo" type="button" onClick={(event) => open(selected, event.currentTarget)} aria-label={`Agrandir : ${photo.alt}`}>
          <Image src={photo.image} alt={photo.alt} />
          <span className="photo-count" aria-hidden="true">⤢ &nbsp; {selected + 1} / {photos.length}</span>
        </button>
      )}
      <div className={archive ? "archive-grid" : "thumbs"} role="group" aria-label={`Photos : ${title}`}>
        {photos.map((item, index) => (
          <button key={item.image.src} type="button" className="thumb"
            aria-label={archive ? `Agrandir la capture ${index + 1} : ${item.alt}` : item.alt}
            aria-pressed={archive ? undefined : selected === index}
            onClick={(event) => archive ? open(index, event.currentTarget) : setSelected(index)}>
            <Image src={item.image} alt="" />
            {archive && <span>Capture {index + 1} <span aria-hidden="true">Agrandir ↗</span></span>}
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-labelledby={id} className="lightbox"
        onClose={() => trigger.current?.focus()}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            dialog.current?.close();
          }
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="lightbox-inner">
          <div className="lightbox-header">
            <strong id={id}>{title}</strong>
            <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Fermer la galerie">×</button>
          </div>
          <Image src={photo.image} alt={photo.alt} loading="lazy" />
          <div className="lightbox-controls">
            <button type="button" onClick={() => move(-1)} aria-label="Photo précédente">←</button>
            <span aria-live="polite">{selected + 1} / {photos.length} · {photo.alt}</span>
            <button type="button" onClick={() => move(1)} aria-label="Photo suivante">→</button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
