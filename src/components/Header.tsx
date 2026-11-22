import Logo from "./Logo";

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3.5 pb-7 pt-2">
      <Logo />
      <span className="rounded-full bg-gblue px-3.5 py-2 text-[0.74rem] font-bold text-white">
        OFFICIAL PROJECT DEMONSTRATION SHOWCASE ACKNOWLEDGEMENT
      </span>
    </header>
  );
}
