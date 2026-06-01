import { fmt } from "../utils/helpers";

function LineChart({ transactions }) {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const incomeByDay = {}, expByDay = {};
  transactions.forEach((t) => {
    const d = parseInt(t.date.split("-")[2]);
    if (t.type === "Income") incomeByDay[d] = (incomeByDay[d] || 0) + t.amount;
    else expByDay[d] = (expByDay[d] || 0) + Math.abs(t.amount);
  });
  const maxVal = Math.max(...days.map(d => Math.max(incomeByDay[d] || 0, expByDay[d] || 0)), 10000);
  const W = 400, H = 160, padL = 40, padB = 24, padT = 10, padR = 10;
  const innerW = W - padL - padR, innerH = H - padB - padT;
  const xPos = (d) => padL + ((d - 1) / 30) * innerW;
  const yPos = (v) => padT + innerH - (v / maxVal) * innerH;

  const buildPath = (obj) => {
    const pts = days.map(d => [xPos(d), yPos(obj[d] || 0)]);
    return pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  };

  const buildArea = (obj, fill) => {
    const pts = days.map(d => [xPos(d), yPos(obj[d] || 0)]);
    const top = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
    return `${top} L${xPos(31)},${yPos(0)} L${xPos(1)},${yPos(0)} Z`;
  };

  const yTicks = [0, maxVal * 0.25, maxVal * 0.5, maxVal * 0.75, maxVal].reverse();

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}>
      {yTicks.map((v, i) => (
        <g key={i}>
          <line x1={padL} x2={W - padR} y1={yPos(v)} y2={yPos(v)} stroke="#333" strokeWidth="0.5" strokeDasharray="3,3" />
          <text x={padL - 4} y={yPos(v) + 4} textAnchor="end" fill="#666" fontSize="9">{v >= 1000 ? Math.round(v / 1000) + "K" : v}</text>
        </g>
      ))}
      {[1, 6, 11, 16, 21, 26, 31].map(d => (
        <text key={d} x={xPos(d)} y={H - 6} textAnchor="middle" fill="#666" fontSize="9">{d} May</text>
      ))}
      <defs>
        <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D9E75" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#1D9E75" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E24B4A" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#E24B4A" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={buildArea(incomeByDay)} fill="url(#incGrad)" />
      <path d={buildArea(expByDay)} fill="url(#expGrad)" />
      <path d={buildPath(incomeByDay)} fill="none" stroke="#1D9E75" strokeWidth="2" />
      <path d={buildPath(expByDay)} fill="none" stroke="#E24B4A" strokeWidth="2" />
    </svg>
  );
}

export default LineChart;