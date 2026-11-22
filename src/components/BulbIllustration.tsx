export default function BulbIllustration() {
  return (
    <svg viewBox="0 0 240 230" fill="none" role="img" aria-label="Lightbulb illustration" className="h-auto w-full">
      <circle className="glow" cx="120" cy="100" r="84" fill="#F4B400" opacity="0.12" style={{ transformOrigin: "120px 100px" }} />
      <g strokeWidth="6" strokeLinecap="round">
        <line className="ray" x1="120" y1="24" x2="120" y2="6" stroke="#4285F4" />
        <line className="ray" x1="164" y1="38" x2="174" y2="23" stroke="#DB4437" />
        <line className="ray" x1="76" y1="38" x2="66" y2="23" stroke="#0F9D58" />
        <line className="ray" x1="191" y1="74" x2="208" y2="68" stroke="#F4B400" />
        <line className="ray" x1="49" y1="74" x2="32" y2="68" stroke="#4285F4" />
      </g>
      <path d="M120 38a62 62 0 0 0-36 112c8 7 12 14 12 24h48c0-10 4-17 12-24A62 62 0 0 0 120 38z" fill="#FFF4CC" stroke="#F4B400" strokeWidth="6" strokeLinejoin="round" />
      <path d="M104 150v-24l16-16 16 16v24" stroke="#DB4437" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="96" y="182" width="48" height="10" rx="5" fill="#5f6368" />
      <rect x="103" y="196" width="34" height="10" rx="5" fill="#202124" />
      <rect x="26" y="150" width="18" height="18" rx="3" fill="#4285F4" transform="rotate(-12 35 159)" />
      <circle cx="210" cy="142" r="9" fill="#DB4437" />
      <polygon points="196,200 216,200 206,182" fill="#0F9D58" />
    </svg>
  );
}
