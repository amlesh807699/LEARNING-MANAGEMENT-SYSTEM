import { memo } from "react";

const ActionCard = memo(
  ({
    icon,
    title,
    description,
    onClick,
  }) => {
    return (
      <div
        onClick={onClick}
        className="
          cursor-pointer
          bg-white
          rounded-3xl
          p-8
          shadow-lg
          hover:shadow-2xl
          hover:-translate-y-3
          transition-all
        "
      >
        <div className="text-5xl">
          {icon}
        </div>

        <h3 className="text-2xl font-bold mt-6">
          {title}
        </h3>

        <p className="mt-3 text-slate-600">
          {description}
        </p>
      </div>
    );
  }
);

export default ActionCard;