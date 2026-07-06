import {
  lazy,
  Suspense,
  useEffect,
  useState,
} from "react";

import { useParams } from "react-router-dom";

import { getEnrollments } from "../../services/enrollmentService";

import Loader from "../../Components/common/Loader";
import PageHeader from "../../Components/common/PageHeader";
import EmptyState from "../../Components/common/EmptyState";
const EnrollmentTable = lazy(() =>
  import("../../components/EnrollmentTable")
);

const Enrollment = () => {
  const { courseid } = useParams();

  const [enrollments, setEnrollments] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  useEffect(() => {
    const fetchData =
      async () => {
        try {
          const data =
            await getEnrollments(
              courseid
            );

          setEnrollments(data);
        } catch (err) {
          console.error(err);

          setError(
            "Failed to load enrollments"
          );
        } finally {
          setLoading(false);
        }
      };

    if (courseid) {
      fetchData();
    }
  }, [courseid]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-lg font-medium">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <PageHeader
        badge="👨‍🎓 Enrollments"
        title="Course Enrollments"
        description="Track enrolled students and monitor learning progress."
        total={enrollments.length}
      />

      <div className="max-w-7xl mx-auto px-6 py-10">

        <Suspense fallback={<Loader />}>
          {enrollments.length === 0 ? (
            <EmptyState
              title="No Enrollments Found"
              description="No students have enrolled in this course yet."
            />
          ) : (
            <EnrollmentTable
              enrollments={
                enrollments
              }
            />
          )}
        </Suspense>

      </div>

    </div>
  );
};

export default Enrollment;