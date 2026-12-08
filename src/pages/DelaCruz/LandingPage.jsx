import side from '../../assets/LightBulb.png'

const INPUT =
  'h-14 w-full rounded-[8px] bg-[#7f8c6a] px-4 text-center text-lg text-[#f5f0e6] shadow-[0_6px_0_#c8b48a] outline-none placeholder:text-[#f5f0e6]'

export default function LandingPage() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#1e3b2f] px-4 pt-40 pb-16">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#f5f0e6] [clip-path:polygon(44%_0,56%_0,94%_100%,6%_100%)]"
      />
      <img
        src={side}
        alt=""
        className="pointer-events-none absolute bottom-160 left-1/2 w-[1000px] -translate-x-1/2"
      />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center gap-8">
        <h1 className="font-display text-6xl tracking-wide whitespace-nowrap text-[#1e3b2f] [text-shadow:4px_4px_0_#c8b48a] sm:text-7xl">
          SIDE QUEST
        </h1>
        <form className="flex w-full flex-col gap-5">
          <input type="email" placeholder="Enter your CIT-U email" className={INPUT} />
          <input type="password" placeholder="Enter your password" className={INPUT} />
          <button
            type="button"
            className="h-12 w-full rounded-[8px] bg-[#1e3b2f] text-lg text-[#f5f0e6] shadow-[0_6px_0_#c8b48a] hover:bg-[#2c5143]"
          >
            That’s me
          </button>
        </form>
      </div>
    </main>
  )
}