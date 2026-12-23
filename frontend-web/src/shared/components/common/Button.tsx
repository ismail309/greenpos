import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

function Button({
  variant = "primary",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-green-700 text-white hover:bg-green-800",

    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200",

    danger: "bg-red-600 text-white hover:bg-red-700",

    ghost: "text-gray-700 hover:bg-gray-100",
  };

  return (
    <button
      className={`
        inline-flex
        items-center
        justify-center

        rounded-lg

        px-4
        py-2

        text-sm
        font-medium

        transition-colors

        disabled:cursor-not-allowed
        disabled:opacity-50

        ${variants[variant]}

        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
