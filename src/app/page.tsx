import Image from "next/image";
import Link from "next/link";

export default function WelcomePage() {
  return (
    <main className="h-full min-h-[926px] bg-black flex flex-col items-center justify-between overflow-hidden">
      <div className="flex-1 flex flex-col items-center justify-center w-full px-6 pt-16">
        <Image
          src="/images/TrippyDarkLogo.png"
          alt="Trippy"
          width={193}
          height={58}
          className="w-[193px] h-auto object-contain"
          priority
        />
        <h1 className="font-plus-jakarta font-bold text-[30px] leading-[1.21] text-white text-center mt-8">
          Welcome to Trippy!
        </h1>
      </div>

      <Link
        href="/onboarding"
        className="mx-6 mb-12 w-full max-w-[396px] py-3 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] text-white uppercase tracking-wide shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] hover:opacity-95 transition-opacity focus:outline-none focus:ring-2 focus:ring-trippy-teal/50 focus:ring-offset-2 focus:ring-offset-black"
        style={{
          background: "linear-gradient(to right, #5468ff, #81d8d0)",
        }}
      >
        GET STARTED
      </Link>
    </main>
  );
}
