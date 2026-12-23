import Image from "next/image";
import { getCourses } from "@/lib/api";

export default async function CoursesPage() {
  let courses = [];
  let error = "";

  try {
    courses = await getCourses();
  } catch (error) {
    error = error.message || "Unable to load courses.";
  }

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            Explore Our Courses
          </h1>

          <p className="mt-3 text-gray-600">
            Learn new skills and build your future with EduEnroll.
          </p>
        </div>

        {error && <p className="text-center text-red-500">{error}</p>}

        {!error && courses.length === 0 && (
          <p className="text-center text-gray-500">
            No courses available right now.
          </p>
        )}

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <article
              key={course._id}
              className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-52 w-full">
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                    {course.category}
                  </span>

                  <span className="text-sm capitalize text-gray-500">
                    {course.level}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-gray-900">
                  {course.title}
                </h2>

                <p className="mt-3 line-clamp-3 text-sm text-gray-600">
                  {course.description}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xl font-bold text-blue-600">
                    ${Number(course.price).toFixed(2)}
                  </span>

                  <span className="text-sm text-gray-500">
                    {course.lessons?.length || 0} Lessons
                  </span>
                </div>

                <button className="mt-5 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700">
                  View Course
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
