import PrototypeIllustration from "./PrototypeIllustration";
import { showcasePillars } from "../data/content";

export default function Showcase() {
  return (
    <section aria-labelledby="showcase" className="mt-5 grid items-center gap-7 rounded-3xl bg-[#eaf1fe] p-7 sm:p-10 md:grid-cols-[1fr_1.1fr]">
      <div>
        <h2 id="showcase" className="text-2xl font-extrabold tracking-tight sm:text-[1.7rem]">THE PROJECT DEMONSTRATION SHOWCASE</h2>
        <p className="mt-3 max-w-[46ch] leading-relaxed text-[#3c4043]">
          The Project Demonstration Showcase provided a platform for students to present their projects, demonstrate working prototypes and share their technological solutions with fellow participants and the invited guest.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {showcasePillars.map((p) => (
            <li key={p.label} className={`rounded-full border-2 bg-white px-3.5 py-1 text-sm font-bold ${p.color}`}>{p.label}</li>
          ))}
        </ul>
      </div>
      <div className="mx-auto w-full max-w-[380px]"><PrototypeIllustration /></div>
    </section>
  );
}
