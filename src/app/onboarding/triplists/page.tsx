import Link from "next/link";
import dynamic from "next/dynamic";

const TripListsCarousel = dynamic(() => import("./TripListsCarousel"), { ssr: false });

export default function TripListsPage() {
  return (
    <main className="min-h-full flex flex-col bg-black overflow-auto">
      {/* Carousel centered in the middle of the page */}
      <section className="flex-1 flex items-center justify-center px-4 shrink-0 min-h-[280px]">
        <TripListsCarousel />
      </section>

      {/* Pagination + title + description — same position and style as previous page ("Find the best activities") */}
      <div className="flex flex-col items-center justify-center px-6 py-8 pb-4 mb-10 shrink-0">
        <div className="flex justify-center gap-1.5 mb-4">
          <span className="h-1 w-[26px] rounded-full bg-trippy-dot" />
          <span className="h-1 w-[26px] rounded-full bg-white" />
          <span className="h-1 w-[26px] rounded-full bg-trippy-dot" />
        </div>
        <h2 className="font-plus-jakarta font-bold text-[25px] text-white text-center">
          Save & plan to your TripLists
        </h2>
        <p className="mt-2 text-[14px] text-white/87 leading-[1.5] text-center max-w-[299px]">
          Add activities and organize
          <br />
          them your way.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 px-5 pb-10 mt-auto shrink-0">
        <Link
          href="/onboarding"
          className="flex-1 py-3 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] text-white uppercase shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] bg-trippy-gray hover:opacity-90 transition-opacity"
        >
          BACK
        </Link>
        <Link
          href="/onboarding/connect"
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
