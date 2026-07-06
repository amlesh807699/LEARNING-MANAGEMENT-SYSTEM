import {
  lazy,
  Suspense,
  useEffect,
  useMemo,
  useState,
} from "react";

import { getTeacherCourses } from "../../services/courseSerivce";

import PageHeader from "../../Components/common/PageHeader";
import EmptyState from "../../Components/common/EmptyState";

const CourseOverview = lazy(() =>
  import("../../components/CourseOverview")
);

const CourseSearch = lazy(() =>
  import("../../components/CourseSearch")
);

const CourseList = lazy(() =>
  import("../../components/CourseList")
);

const CourseTips = lazy(() =>
  import("../../components/CourseTips")
);

const AllCourse = () => {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getTeacherCourses();
        setCourses(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) =>
      course.title
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [courses, search]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">

      <PageHeader
        badge="📚 Course Management"
        title="Manage Your Learning Content"
        description="View and manage all your created courses"
        total={courses.length}
      />

      <Suspense fallback={<div>Loading...</div>}>
        <CourseOverview total={courses.length} />
      </Suspense>

      <section className="max-w-7xl mx-auto px-6 py-14">

        <Suspense fallback={<div>Loading...</div>}>
          <CourseSearch
            search={search}
            setSearch={setSearch}
          />
        </Suspense>

        <div className="mt-10">

          <Suspense fallback={<div>Loading...</div>}>
            {filteredCourses.length === 0 ? (
              <EmptyState
                title="No Courses Found"
                description="No course matches your search. Try a different keyword or create a new course."
              />
            ) : (
              <CourseList
                courses={filteredCourses}
              />
            )}
          </Suspense>

        </div>

      </section>

      <Suspense fallback={<div>Loading...</div>}>
        <CourseTips />
      </Suspense>

    </div>
  );
};

export default AllCourse;