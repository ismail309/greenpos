import type { ReactNode } from "react";

type StatCardProps = {
  title: string;
  value: string;
  change?: string;
  icon: ReactNode;
  positive?: boolean;
};

function StatCard({
  title,
  value,
  change,
  icon,
  positive = true,
}: StatCardProps) {
  return (
    <div
      className="
        rounded-2xl
        border
        bg-white
        p-5
        shadow-sm
        transition
        hover:shadow-md
      "
    >
      <div
        className="
          flex
          items-start
          justify-between
        "
      >
        <div>
          <p
            className="
              text-sm
              text-gray-500
            "
          >
            {title}
          </p>

          <h2
            className="
              mt-2
              text-2xl
              font-bold
              text-gray-800
            "
          >
            {value}
          </h2>

          {change && (
            <p
              className={`
                mt-2
                text-sm
                font-medium

                ${positive ? "text-green-600" : "text-red-600"}
              `}
            >
              {positive ? "↑" : "↓"} {change}
            </p>
          )}
        </div>

        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            bg-green-100
            text-green-700
          "
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default StatCard;
