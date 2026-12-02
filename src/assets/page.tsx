// Server Component: no "use client" here.
import CourseCard, { LoadBadge, SearchBox } from "@/components/CourseCard";

// CIT-U CPE 1st Sem Load Dataset (from the final slide)
const courses = [
  { id: "c1", code: "CPEPE361", title: "Software Dev 1", units: 3 },
  { id: "c2", code: "CPE363", title: "Software Design", units: 3 },
  { id: "c3", code: "ES085", title: "Computer Prog 2", units: 2 },
  { id: "c4", code: "CPE463", title: "Computer Arch", units: 4 },
];

export default function CoursesPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">My CPE Load</h1>
          <p className="text-sm text-gray-600">Tap a course to enroll or drop it.</p>
        </div>
        <LoadBadge />
      </header>

      <SearchBox courses={courses} />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            code={course.code}
            title={course.title}
            units={course.units}
          />
        ))}
      </section>
    </main>
  );
}
