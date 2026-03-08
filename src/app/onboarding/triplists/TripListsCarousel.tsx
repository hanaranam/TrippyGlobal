"use client";

import { useState, useEffect } from "react";

const BASE = "/images/onboarding";

const RECS = [
  { src: `${BASE}/SaiKung.png`, title: "Sai Kung Cliff Jumping", location: "Sai Kung", rating: "4.8", liked: false },
  { src: `${BASE}/DragonsBackHike.png`, title: "Dragon's Back Hike", location: "Shek O Road", rating: "4.7", liked: true },
  { src: `${BASE}/BigWaveBaySurf.png`, title: "Big Wave Bay Surf", location: "Shek O Road", rating: "4.3", liked: false },
];

const SLOT_HEIGHT_SMALL = 97;
const SLOT_HEIGHT_LARGE = 103.86;
const SLOT_WIDTH_SMALL = 362.38;
const SLOT_WIDTH_LARGE = 388;
const CAROUSEL_HEIGHT = SLOT_HEIGHT_SMALL + SLOT_HEIGHT_LARGE + SLOT_HEIGHT_SMALL;

function HeartIcon({ filled }: { filled: boolean }) {
  if (!filled) {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="url(#heartGradient)">
      <defs>
        <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5468ff" />
          <stop offset="100%" stopColor="#81d8d0" />
        </linearGradient>
      </defs>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function PlusCircleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

function RecCardInner({
  src,
  title,
  location,
  rating,
  liked,
  imageSize,
}: {
  src: string;
  title: string;
  location: string;
  rating: string;
  liked: boolean;
  imageSize: "small" | "large";
}) {
  const size = imageSize === "large" ? 80 : 70;
  return (
    <div className="flex items-center justify-between gap-3 w-full h-full bg-trippy-gray rounded-[18px] p-3.5">
      <div className="flex gap-3.5 items-center min-w-0 flex-1">
        <div className="relative shrink-0 overflow-hidden rounded-xl bg-black/20" style={{ width: size, height: size }}>
          <img src={src} alt="" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div className="flex flex-col gap-1.5 min-w-0">
          <p className="font-plus-jakarta font-semibold text-white text-[15px] leading-tight truncate">{title}</p>
          <p className="font-plus-jakarta text-white/87 text-[11px]">{location} • {rating} ★</p>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button type="button" className="p-1" aria-label="Like">
          <HeartIcon filled={liked} />
        </button>
        <button type="button" className="p-1" aria-label="Add">
          <PlusCircleIcon />
        </button>
      </div>
    </div>
  );
}

export default function TripListsCarousel() {
  const [centerIndex, setCenterIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCenterIndex((i) => (i + 1) % 3);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden mx-auto"
      style={{ height: CAROUSEL_HEIGHT, width: SLOT_WIDTH_LARGE }}
    >
      {RECS.map((rec, i) => {
        const position = (i - centerIndex + 3) % 3;
        const isMiddle = position === 1;
        const top =
          position === 0 ? 0 : position === 1 ? SLOT_HEIGHT_SMALL : SLOT_HEIGHT_SMALL + SLOT_HEIGHT_LARGE;
        const width = isMiddle ? SLOT_WIDTH_LARGE : SLOT_WIDTH_SMALL;
        const height = isMiddle ? SLOT_HEIGHT_LARGE : SLOT_HEIGHT_SMALL;
        return (
          <div
            key={rec.src}
            className="absolute left-1/2 -translate-x-1/2 transition-all duration-500 ease-out"
            style={{
              top,
              width,
              height,
              opacity: isMiddle ? 1 : 0.8,
            }}
          >
            <RecCardInner
              src={rec.src}
              title={rec.title}
              location={rec.location}
              rating={rec.rating}
              liked={rec.liked}
              imageSize={isMiddle ? "large" : "small"}
            />
          </div>
        );
      })}
    </div>
  );
}
