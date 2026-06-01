import { fmt } from "../utils/helpers";
function DonutChart({ data, total }) {
  const size = 180, cx = 90, cy = 90, r = 70, stroke = 28;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const slices = data.map((d) => {
    const pct = d.value / total;
    const dash = pct * circ;
    const gap = circ - dash;
    const s = { ...d, dash, gap, offset, pct };
    offset += dash;
    return s;
  });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {slices.map((s, i) => (
        <circle
          key={i}
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={s.color}
          strokeWidth={stroke}
          strokeDasharray={`${s.dash} ${s.gap}`}
          strokeDashoffset={-s.offset + circ / 4}
          style={{ transition: "all 0.5s ease" }}
        />
      ))}
      <text x={cx} y={cy - 8} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="600">{fmt(total)}</text>
      <text x={cx} y={cy + 10} textAnchor="middle" fill="#aaa" fontSize="11">Total</text>
    </svg>
  );
}

export default DonutChart;