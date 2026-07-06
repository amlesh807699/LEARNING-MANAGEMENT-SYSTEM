import { memo } from "react";

const LessonStats = memo(() => {
  const stats = [
    {
      value: "12",
      color: "text-indigo-600",
      label: "Lessons Created",
    },
    {
      value: "245",
      color: "text-cyan-600",
      label: "Students",
    },
    {
      value: "4.9",
      color: "text-violet-600",
      label: "Rating",
    },
    {
      value: "95%",
      color: "text-green-600",
      label: "Completion",
    },
  ];

  return (
    <div className="grid md:grid-cols-4 gap-5 mb-10">
      {stats.map((item) => (
        <div
          key={item.label}
          className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100"
        >
          <h3
            className={`text-3xl font-bold ${item.color}`}
          >
            {item.value}
          </h3>

          <p className="text-slate-500 mt-1">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
});

export default LessonStats;