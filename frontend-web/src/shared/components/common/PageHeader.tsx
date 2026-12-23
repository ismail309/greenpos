import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description?: string;
  action?: ReactNode;
};

function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div
      className="
        mb-6
        flex
        items-center
        justify-between
      "
    >
      {/* Title Section */}
      <div>
        <h1
          className="
            text-2xl
            font-semibold
            text-gray-800
          "
        >
          {title}
        </h1>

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

      {/* Action */}
      {action && <div>{action}</div>}
    </div>
  );
}

export default PageHeader;
