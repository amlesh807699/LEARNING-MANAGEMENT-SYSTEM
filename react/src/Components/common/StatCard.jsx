const StatCard = ({
  title,
  value,
  color = "indigo",
}) => {
  return (
    <div
      className={`
        bg-${color}-50
        rounded-2xl
        p-6
      `}
    >
      <h3 className="text-slate-500 text-sm">
        {title}
      </h3>

      <p
        className={`
          text-xl
          font-bold
          text-${color}-600
          mt-2
        `}
      >
        {value}
      </p>
    </div>
  );
};

export default StatCard;