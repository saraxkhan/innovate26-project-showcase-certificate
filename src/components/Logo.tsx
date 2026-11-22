type Props = { height?: number; label?: string; sub?: string };

export default function Logo({ height = 34, label = "INNOVATE 2026", sub = "GDGOC BIET" }: Props) {
  const width = Math.round((height * 262) / 181);
  return (
    <div className="flex items-center gap-3">
      <img src="/gdg-logo.png" alt="GDGoC logo" width={width} height={height} className="block flex-none" style={{ width, height }} />
      <div className="leading-tight">
        <b className="block text-[1.05rem]">{label}</b>
        <small className="text-[0.8rem] font-medium text-mute">{sub}</small>
      </div>
    </div>
  );
}
