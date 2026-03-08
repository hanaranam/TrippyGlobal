import Link from "next/link";

// Figma MCP assets (map + 5 avatars + add badge). Replace with local assets for production.
const MAP_IMAGE = "https://www.figma.com/api/mcp/asset/45e74940-7b6f-4232-a4a0-add0678c95d6";
const AVATARS = [
  "https://www.figma.com/api/mcp/asset/93f5a310-21cb-42b7-b403-19e4d76f2dd1",
  "https://www.figma.com/api/mcp/asset/fe6a254a-4ac4-4348-8a25-d63eecd41320",
  "https://www.figma.com/api/mcp/asset/10391091-47d2-43d3-abd4-8f36e4e5e9b0",
  "https://www.figma.com/api/mcp/asset/376e6b28-1fd0-475e-b1c9-c4ac2d1e5ada",
  "https://www.figma.com/api/mcp/asset/7053c0de-3288-4c38-b5df-ce31a206c033",
];

// Avatar positions over map (left in px, top relative to map top 0)
const AVATAR_POSITIONS = [
  { left: 68, top: 318 },
  { left: 329, top: 277 },
  { left: 163, top: 163 },
  { left: 329, top: 218 },
  { left: 68, top: 250 },
];

export default function ConnectPage() {
  return (
    <main className="min-h-full flex flex-col bg-black overflow-auto">
      {/* World map + avatars */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden shrink-0 min-h-[340px] w-full">
        <div className="relative h-[337px] w-[524px] -ml-12 flex-shrink-0">
          <img
            src={MAP_IMAGE}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute left-0 top-0 h-[337px] w-full flex justify-center">
          <div className="relative h-full w-[524px] -ml-12">
            {AVATARS.map((src, i) => (
              <div
                key={i}
                className="absolute"
                style={{
                  left: AVATAR_POSITIONS[i].left,
                  top: AVATAR_POSITIONS[i].top,
                  width: 60,
                  height: 60,
                }}
              >
                <img
                  src="/icons/add.svg"
                  alt="Add"
                  className="absolute z-10"
                  style={{ width: 24, height: 24, left: -16, top: 0 }}
                />
                <div className="absolute inset-0 rounded-full overflow-hidden border-2 border-black bg-trippy-gray">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pagination + title + description — same layout as other onboarding pages */}
      <div className="flex flex-col items-center justify-center px-6 py-8 pb-4 mb-10 shrink-0">
        <div className="flex justify-center gap-1.5 mb-4">
          <span className="h-1 w-[26px] rounded-full bg-trippy-dot" />
          <span className="h-1 w-[26px] rounded-full bg-trippy-dot" />
          <span className="h-1 w-[26px] rounded-full bg-white" />
        </div>
        <h2 className="font-plus-jakarta font-bold text-[25px] text-white text-center">
          Connect
        </h2>
        <p className="mt-2 text-[14px] text-white/87 leading-[1.5] text-center max-w-[299px]">
          Get tips from other travelers in the community & connect with friends!
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 px-5 pb-10 mt-auto shrink-0">
        <Link
          href="/onboarding/triplists"
          className="flex-1 py-3 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] text-white uppercase shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] bg-trippy-gray hover:opacity-90 transition-opacity"
        >
          BACK
        </Link>
        <Link
          href="/login"
          className="flex-1 py-3 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] text-white uppercase shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] hover:opacity-95 transition-opacity"
          style={{
            background: "linear-gradient(to right, #5468ff, #81d8d0)",
          }}
        >
          GET STARTED
        </Link>
      </div>
    </main>
  );
}
