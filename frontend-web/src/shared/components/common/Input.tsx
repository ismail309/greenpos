import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

function Input({ label, error, className = "", ...props }: InputProps) {
  return (
    <div
      className="
        flex
        flex-col
        gap-1
      "
    >
      {label && (
        <label
          className="
            text-sm
            font-medium
            text-gray-700
          "
        >
          {label}
        </label>
      )}

      <input
        className={`
          h-10

          rounded-lg

          border

          px-3

          text-sm

          outline-none

          transition

          placeholder:text-gray-400

          focus:border-green-600
          focus:ring-2
          focus:ring-green-100

          ${error ? "border-red-500" : "border-gray-300"}

          ${className}
        `}
        {...props}
      />

      {error && (
        <p
          className="
            text-xs
            text-red-600
          "
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
