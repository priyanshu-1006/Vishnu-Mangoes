"use client";

import { ArrowLeft, ArrowRight, Maximize2, Play } from "lucide-react";
import { useState } from "react";
import { ownerPhotos, ownerVideos } from "@/lib/gallery";
import { Modal } from "./header";
import { Picture } from "./photo";

export function OwnerGallery() {
  const [active, setActive] = useState<number | null>(null);
  const [videoIndex, setVideoIndex] = useState<number | null>(null);
  const photo = active === null ? null : ownerPhotos[active];
  const video = videoIndex === null ? null : ownerVideos[videoIndex];

  function step(offset: number) {
    setActive((current) => current === null ? null : (current + offset + ownerPhotos.length) % ownerPhotos.length);
  }

  return (
    <div className="wrap section gallery-page">
      <h2>Fruit and packing photos</h2>
      <div className="gallery-grid">
        {ownerPhotos.map((item, index) => (
          <button className="gallery-card" type="button" aria-label={`Open photo: ${item.title}`} key={item.id} onClick={() => setActive(index)}>
            <Picture className="gallery-cover" photo={{ src: `/images/gallery/${item.id}-640.webp`, alt: item.alt }} width={item.width} height={item.height} sizes="(min-width: 1050px) 30vw, 48vw" />
            <span>{item.title}<Maximize2 size={16} aria-hidden="true" /></span>
          </button>
        ))}
      </div>
      <h2 className="gallery-video-heading">Videos</h2>
      <div className="gallery-grid">
        {ownerVideos.map((item, index) => (
          <button className="gallery-card" type="button" key={item.id} onClick={() => setVideoIndex(index)} aria-label={`Play video: ${item.title}`}>
            <div className="gallery-video">
              <Picture className="gallery-cover" photo={{ src: `/images/gallery/${item.id}-poster.webp`, alt: "" }} width={item.posterWidth} height={item.posterHeight} sizes="(min-width: 1050px) 30vw, 48vw" />
              <span className="play-icon"><Play size={23} fill="currentColor" aria-hidden="true" /></span>
            </div>
            <span>{item.title}<Play size={16} aria-hidden="true" /></span>
          </button>
        ))}
      </div>
      {photo && (
        <Modal title="Gallery photo" onClose={() => setActive(null)}>
          <Picture
            className="lightbox-image"
            photo={{ src: `/images/gallery/${photo.id}.webp`, alt: photo.alt }}
            width={photo.width}
            height={photo.height}
            sizes="460px"
            eager
          />
          <div className="lightbox-controls">
            <button className="icon-button" type="button" aria-label="Previous photo" onClick={() => step(-1)}><ArrowLeft /></button>
            <p role="status">{photo.title} <small>{(active ?? 0) + 1} of {ownerPhotos.length}</small></p>
            <button className="icon-button" type="button" aria-label="Next photo" onClick={() => step(1)}><ArrowRight /></button>
          </div>
        </Modal>
      )}
      {video && (
        <Modal title={video.title} onClose={() => setVideoIndex(null)}>
          <video className="lightbox-video" controls playsInline preload="none" width={video.width} height={video.height} aria-label={video.description} src={`/videos/${video.id}.webm`} poster={`/images/gallery/${video.id}-poster.webp`}>
            Your browser cannot play this video.
          </video>
          <p className="muted">{video.description}</p>
        </Modal>
      )}
    </div>
  );
}
