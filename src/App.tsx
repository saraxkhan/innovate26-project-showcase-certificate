import Header from "./components/Header";
import Hero from "./components/Hero";
import Showcase from "./components/Showcase";
import EventInfo from "./components/EventInfo";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div aria-hidden="true" className="tile pointer-events-none fixed -left-6 -top-8 z-0 aspect-[1.1] w-[clamp(90px,15vw,210px)] -rotate-3 rounded bg-gblue opacity-90" />
      <div aria-hidden="true" className="tile pointer-events-none fixed -bottom-8 -right-6 z-0 aspect-[1.1] w-[clamp(90px,15vw,210px)] rotate-3 rounded bg-gyellow opacity-90" />
      <div aria-hidden="true" className="tile pointer-events-none fixed -bottom-10 left-[12%] z-0 hidden aspect-[1.1] w-[110px] rotate-6 rounded bg-gred opacity-90 md:block" />
      <main className="relative z-10 mx-auto max-w-5xl px-5 pb-12 pt-[max(24px,env(safe-area-inset-top))]">
        <Header />
        <Hero />
        <Showcase />
        <EventInfo />
        <Footer />
      </main>
    </div>
  );
}
