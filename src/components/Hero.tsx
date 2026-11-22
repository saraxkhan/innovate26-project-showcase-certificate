import BulbIllustration from "./BulbIllustration";

export default function Hero() {
  return (
    <section aria-labelledby="title" className="relative overflow-hidden rounded-[28px] border border-line bg-white p-7 shadow-[0_20px_50px_-24px_rgba(66,133,244,0.35)] sm:p-12">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-1">
        <i className="flex-1 bg-gblue" /><i className="flex-1 bg-gred" /><i className="flex-1 bg-gyellow" /><i className="flex-1 bg-ggreen" />
      </div>
      <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h1 id="title" className="text-[clamp(1.7rem,5.2vw,2.9rem)] font-extrabold leading-[1.1] tracking-tight">
            PROJECT DEMONSTRATION SHOWCASE PARTICIPATION <span className="text-ggreen">ACKNOWLEDGED!</span>
          </h1>
          <p className="mt-5 max-w-[62ch] text-[clamp(1rem,2.4vw,1.12rem)] leading-relaxed text-[#3c4043]">
            This is to officially acknowledge that the certificate holder has successfully participated in the Project Demonstration Showcase by presenting and demonstrating their project during <strong className="text-ink">INNOVATE 2026</strong>, organized by Google Developer Groups on Campus, BIET, on <strong className="text-ink">24 November 2026</strong> at <strong className="text-ink">BIET Auditorium</strong>.
          </p>
          <p className="mt-5 max-w-[62ch] border-l-4 border-gyellow pl-4 leading-relaxed text-mute">
            Your participation in the Project Demonstration Showcase reflects your technical skills, creativity, problem-solving abilities and enthusiasm for developing innovative solutions. We appreciate your contribution and participation in making INNOVATE 2026 a platform for technology, innovation and collaboration.
          </p>
          <p className="mt-6 inline-block rounded-full bg-[#fff4cc] px-4 py-1.5 text-sm font-bold">Ideas Today... Impact Tomorrow...</p>
        </div>
        <div className="relative order-first mx-auto w-44 md:order-last md:w-full md:max-w-[280px]">
          <BulbIllustration />
          <span className="pop absolute bottom-3 right-2 grid h-14 w-14 place-items-center rounded-full bg-ggreen shadow-lg ring-4 ring-white" aria-label="Acknowledged">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </span>
        </div>
      </div>
    </section>
  );
}
