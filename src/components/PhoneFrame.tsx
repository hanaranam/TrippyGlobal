import { ReactNode } from "react";

const FRAME_WIDTH = 428;
const FRAME_HEIGHT = 926;
const FRAME_RADIUS = 30;

export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-4 sm:p-6">
      <div
        className="relative bg-black overflow-hidden shadow-2xl"
        style={{
          width: FRAME_WIDTH,
          height: FRAME_HEIGHT,
          borderRadius: FRAME_RADIUS,
          maxWidth: "100%",
        }}
      >
        <div className="w-full h-full overflow-auto flex flex-col">
          {children}
        </div>
      </div>
    </div>
  );
}

export { FRAME_WIDTH, FRAME_HEIGHT, FRAME_RADIUS };
