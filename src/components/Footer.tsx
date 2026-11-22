import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="px-2 pt-12 text-center">
      <h2 className="text-[clamp(1.3rem,4vw,1.8rem)] font-extrabold tracking-tight">Thank you for showcasing your ideas at INNOVATE 2026!</h2>
      <p className="mb-6 mt-2 text-mute">Keep imagining. Keep creating. Keep innovating.</p>
      <div className="flex justify-center">
        <Logo height={26} label="GDGOC BIET | INNOVATE 2026" sub="Google Developer Groups on Campus" />
      </div>
    </footer>
  );
}
