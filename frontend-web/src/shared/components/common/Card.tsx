import type { ReactNode } from "react";

type CardProps = {
  title?: string;
  value?: string | number;
  description?: string;
  icon?: ReactNode;
  children?: ReactNode;
};

function Card({ title, value, description, icon, children }: CardProps) {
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
      {/* Header */}
      {(title || icon) && (
        <div
          className="
            flex
            items-center
            justify-between
          "
        >
          {title && (
            <p
              className="
                text-sm
                font-medium
                text-gray-500
              "
            >
              {title}
            </p>
          )}

          {icon && <div>{icon}</div>}
        </div>
      )}

      {/* Value */}
      {value !== undefined && (
        <h2
          className="
            mt-3
            text-2xl
            font-bold
            text-gray-800
          "
        >
          {value}
        </h2>
      )}

      {/* Description */}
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

      {/* Custom Content */}
      {children}
    </div>
  );
}

export default Card;
