const EmptyState = ({
  icon = "📭",
  title,
  description,
}) => {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-16 text-center">

      <div className="text-7xl">
        {icon}
      </div>

      <h3 className="text-3xl font-bold mt-6 text-slate-800">
        {title}
      </h3>

      <p className="text-slate-500 mt-3 max-w-md mx-auto">
        {description}
      </p>

    </div>
  );
};

export default EmptyState;