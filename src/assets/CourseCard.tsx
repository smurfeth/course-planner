"use client";

import { useState, useSyncExternalStore } from "react";
import {
  MAX_UNITS,
  subscribe,
  setEnrolled,
  getTotalUnits,
  setQuery,
  getQuery,
  matches,
} from "@/lib/planner";

interface CourseCardProps {
  code: string;
  title: string;
  units: number;
}

export function SearchBox({
  courses,
}: {
  courses: { code: string; title: string }[];
}) {
  const q = useSyncExternalStore(subscribe, getQuery, () => "");
  const shown = courses.filter((c) => matches(c.code, c.title, q)).length;
  return (
    <div className="mb-4">
      <label htmlFor="search" className="mb-1 block text-sm font-semibold">
        Search courses
      </label>
      <input
        id="search"
        type="search"
        value={q}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type a code or title"
        className="min-h-11 w-full rounded-lg border border-gray-300 px-3 text-base sm:max-w-sm"
      />
      <p className="mt-1 text-sm text-gray-600" role="status">
        {shown === 0
          ? "No courses match your search."
          : `Showing ${shown} of ${courses.length} courses`}
      </p>
    </div>
  );
}

export function LoadBadge() {
  const total = useSyncExternalStore(subscribe, getTotalUnits, () => 0);
  const over = total > MAX_UNITS;
  return (
    <div
      role="status"
      className={`rounded-lg border px-4 py-2 text-sm font-semibold ${
        over
          ? "border-amber-500 bg-amber-50 text-amber-800"
          : "border-emerald-600 bg-emerald-50 text-emerald-800"
      }`}
    >
      Active Load: {total} / {MAX_UNITS} units{over ? " (overload)" : ""}
    </div>
  );
}

export default function CourseCard({ code, title, units }: CourseCardProps) {
  const [isEnrolled, setIsEnrolled] = useState(false);
  const q = useSyncExternalStore(subscribe, getQuery, () => "");

  function handleClick() {
    const next = !isEnrolled;
    setIsEnrolled(next);
    setEnrolled(code, units, next);
  }

  // Hidden cards keep their enrolled state; they just aren't shown.
  if (!matches(code, title, q)) return null;

  return (
    <article
      className={`flex flex-col justify-between gap-4 rounded-xl border p-4 ${
        isEnrolled ? "border-emerald-600 bg-emerald-50" : "border-gray-300 bg-white"
      }`}
    >
      <div>
        <p className="text-sm font-semibold text-gray-600">{code}</p>
        <h2 className="text-lg font-bold leading-snug">{title}</h2>
        <p className="mt-1 text-sm text-gray-700">{units} units</p>
        {isEnrolled && (
          <span className="mt-2 inline-block rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-semibold text-white">
            Active Load
          </span>
        )}
      </div>
      <button
        onClick={handleClick}
        aria-pressed={isEnrolled}
        className={`min-h-11 w-full rounded-lg px-3 py-2 text-sm font-semibold ${
          isEnrolled ? "bg-gray-800 text-white" : "bg-blue-700 text-white"
        }`}
      >
        {isEnrolled ? "✅ Enrolled (Click to Drop)" : "➕ Enroll Now"}
      </button>
    </article>
  );
}
