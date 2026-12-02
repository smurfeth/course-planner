// Plain JavaScript logic for the planner: search + enrolled-units total.
// The components only display this state; the behavior lives here.

export const MAX_UNITS = 18;

const enrolledUnits = new Map(); // course code -> units
let totalUnits = 0;
let query = "";
const listeners = new Set();

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// --- Enrolled-units total (Active Load badge) ---
export function setEnrolled(code, units, isEnrolled) {
  if (isEnrolled) enrolledUnits.set(code, units);
  else enrolledUnits.delete(code);
  totalUnits = Array.from(enrolledUnits.values()).reduce((a, b) => a + b, 0);
  notify();
}

export function getTotalUnits() {
  return totalUnits;
}

// --- Course search (personal feature) ---
export function setQuery(value) {
  query = value;
  notify();
}

export function getQuery() {
  return query;
}

export function matches(code, title, q) {
  const needle = q.trim().toLowerCase();
  return (
    needle === "" ||
    code.toLowerCase().includes(needle) ||
    title.toLowerCase().includes(needle)
  );
}
