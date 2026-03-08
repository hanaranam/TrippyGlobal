import Link from "next/link";
import Image from "next/image";

const BASE = "/images/onboarding";

// All three rows have 3 images each (bottom row matches top two)
const ROW_1 = [
  { src: `${BASE}/WeatherForecasting.png`, alt: "Weather Forecasting" },
  { src: `${BASE}/NatureFeels.png`, alt: "Nature Feels" },
  { src: `${BASE}/ArtsCulture.png`, alt: "Arts & Culture" },
];
const ROW_2 = [
  { src: `${BASE}/WydAfterWork.png`, alt: "Wyd After Work" },
  { src: `${BASE}/MostPopularVisits.png`, alt: "Most Popular Visits" },
  { src: `${BASE}/MustEatDishes.png`, alt: "Must-Eat Dishes" },
];
const ROW_3 = [
  { src: `${BASE}/PetsMatter.png`, alt: "Pet Friendly" },
  { src: `${BASE}/ExploringHK.png`, alt: "Exploring Hong Kong" },
  { src: `${BASE}/CoffeeAddicts.png`, alt: "Coffee Addicts" },
];

function Card({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative flex-none w-[calc(100%/6)] shrink-0 aspect-[185/143] min-h-[100px] rounded-[10px] overflow-hidden shadow-lg">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover rounded-[10px]"
        sizes="(max-width: 428px) 33vw, 143px"
      />
    </div>
  );
}

// Looping carousel: content duplicated for seamless loop
function CarouselRow({
  items,
  direction,
}: {
  items: { src: string; alt: string }[];
  direction: "right" | "left";
}) {
  const animationClass =
    direction === "right" ? "animate-scroll-right" : "animate-scroll-left";
  return (
    <div className="w-full overflow-hidden">
      <div
        className={`flex gap-1.5 ${animationClass}`}
        style={{ width: "200%" }}
      >
        {[...items, ...items].map((item, i) => (
          <Card key={`${item.src}-${i}`} src={item.src} alt={item.alt} />
        ))}
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <main className="min-h-full flex flex-col bg-black overflow-hidden">
      {/* Grid: -18.9°, scaled to fill width; 3 rows × 3 images; carousels */}
      <section className="flex-1 flex items-start justify-center pt-2 pb-2 px-0 overflow-visible shrink-0 min-h-[280px]">
        <div
          className="flex flex-col gap-2 origin-center w-[140%] max-w-none"
          style={{
            transform: "rotate(-18.9deg) scale(0.92) translateY(-8px) translateX(-8%)",
          }}
        >
          {/* Top row: scrolls right */}
          <CarouselRow items={ROW_1} direction="right" />
          {/* Second row: scrolls left */}
          <CarouselRow items={ROW_2} direction="left" />
          {/* Third row: scrolls right */}
          <CarouselRow items={ROW_3} direction="right" />
        </div>
      </section>

      {/* Pagination + title + description — gap below matches carousel-to-text spacing */}
      <div className="flex flex-col items-center justify-center px-6 py-8 pb-4 mb-10 shrink-0">
        <div className="flex justify-center gap-1.5 mb-4">
          <span className="h-1 w-[26px] rounded-full bg-white" />
          <span className="h-1 w-[26px] rounded-full bg-trippy-dot" />
          <span className="h-1 w-[26px] rounded-full bg-trippy-dot" />
        </div>
        <h2 className="font-plus-jakarta font-bold text-[25px] text-white text-center">
          Find the best activities
        </h2>
        <p className="mt-2 text-[14px] text-white/87 leading-[1.5] text-center max-w-[299px]">
          Browse or get AI-powered
          <br />
          activity suggestions.
        </p>
      </div>

      {/* Buttons at bottom */}
      <div className="flex gap-4 px-5 pb-10 mt-auto shrink-0">
        <Link
          href="/"
          className="flex-1 py-3 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] text-white uppercase shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] bg-trippy-gray hover:opacity-90 transition-opacity"
        >
          BACK
        </Link>
        <Link
          href="/onboarding/triplists"
          className="flex-1 py-3 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] text-white uppercase shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] hover:opacity-95 transition-opacity"
          style={{
            background: "linear-gradient(to right, #5468ff, #81d8d0)",
          }}
        >
          NEXT
        </Link>
      </div>
    </main>
  );
}
