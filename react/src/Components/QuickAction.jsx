import { useNavigate } from "react-router-dom";
import ActionCard from "./ActionCard";

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

        <ActionCard
          icon="📚"
          title="Create Course"
          description="Build a new course."
          onClick={() =>
            navigate("/teacher/add-course")
          }
        />

        <ActionCard
          icon="🎯"
          title="Manage Courses"
          description="Manage existing courses."
          onClick={() =>
            navigate("/teacher/all-course")
          }
        />

        <ActionCard
          icon="👤"
          title="Profile Settings"
          description="Update profile."
          onClick={() =>
            navigate("/teacher/profile")
          }
        />

      </div>

    </section>
  );
};

export default QuickActions;