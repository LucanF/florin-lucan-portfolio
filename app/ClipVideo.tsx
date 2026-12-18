"use client";

import { useEffect, useRef } from "react";

type Props = { slug: string; label: string; hoverOnly?: boolean };

export default function ClipVideo({ slug, label, hoverOnly = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canHover = matchMedia("(hover: hover)").matches;
    const play = () => video.play().catch(() => {});
    const pause = () => video.pause();

    if (hoverOnly && canHover) {
      const tile = video.closest("a") ?? video;
      tile.addEventListener("mouseenter", play);
      tile.addEventListener("mouseleave", pause);
      tile.addEventListener("focusin", play);
      tile.addEventListener("focusout", pause);
      return () => {
        tile.removeEventListener("mouseenter", play);
        tile.removeEventListener("mouseleave", pause);
        tile.removeEventListener("focusin", play);
        tile.removeEventListener("focusout", pause);
      };
    }

    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : pause()), {
      threshold: 0.4,
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [hoverOnly]);

  return (
    <video
      ref={ref}
      src={`/media/work/${slug}.mp4`}
      poster={`/work/${slug}.jpg`}
      width={1280}
      height={800}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
