import type { ReactNode } from "react";

type ChartCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

function ChartCard({ title, description, children }: ChartCardProps) {
  return (
    <div
      className="
        rounded-2xl
        border
        bg-white
        p-5
        shadow-sm
      "
    >
      <div
        className="
          mb-4
        "
      >
        <h2
          className="
            text-lg
            font-semibold
            text-gray-800
          "
        >
          {title}
        </h2>

        {description && (
          <p
            className="
              mt-1
              text-sm
              text-gray-500
            "
          >
            {description}
          </p>
        )}
      </div>

      <div>{children}</div>
    </div>
  );
}

export default ChartCard;
