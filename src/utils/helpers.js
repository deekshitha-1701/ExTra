export function fmt(n) {
  return "₹" + Math.abs(n).toLocaleString("en-IN");
}