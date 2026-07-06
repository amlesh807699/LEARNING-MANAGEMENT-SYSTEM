import {
  useEffect,
  useState,
  lazy,
  Suspense,
} from "react";

import { useNavigate } from "react-router-dom";

import { getTeacherProfile } from "../../services/teacherServices";

import Loader from "../../Components/common/Loader";
import PageHeader from "../../Components/common/PageHeader";

const TeacherProfile = lazy(() =>
  import("../../components/TeacherProfile")
);

const QuickActions = lazy(() =>
  import("../../Components/QuickAction")
);

const DashboardInfo = lazy(() =>
  import("../../components/DashboardInfo")
);

const Dashboard = () => {
  const navigate = useNavigate();

  const [teacher, setTeacher] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data =
          await getTeacherProfile();

        setTeacher(data);
      } catch (error) {
        console.error(
          "Failed to load profile:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">

      <PageHeader
        badge="👨‍🏫 Teacher Dashboard"
        title={`Welcome Back, ${
          teacher?.name || "Teacher"
        }`}
        description="Manage your courses, lessons, students and teaching profile from one place."
      />

      <Suspense fallback={<Loader />}>
        <TeacherProfile
          teacher={teacher}
        />

        <QuickActions
          navigate={navigate}
        />

        <DashboardInfo />
      </Suspense>

    </div>
  );
};

export default Dashboard;