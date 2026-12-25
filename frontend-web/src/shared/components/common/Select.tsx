import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

type Option = {
  label: string;
  value: string;
};

type Props = {
  value: string;

  options: Option[];

  onChange: (value: string) => void;

  placeholder?: string;

  disabled?: boolean;
};

const Select = ({
  value,
  options,
  onChange,
  placeholder = "Select option",
  disabled = false,
}: Props) => {
  const [open, setOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="
        relative
        w-full
      "
    >
      {/* Button */}

      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen(!open)}
        className="
          flex
          w-full
          items-center
          justify-between
          rounded-md
          border
          bg-white
          px-3
          py-2
          text-sm
          outline-none
          hover:bg-muted
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>

        <ChevronDown
          size={16}
          className={`
            transition-transform
            ${open ? "rotate-180" : ""}
          `}
        />
      </button>

      {/* Dropdown */}

      {open && (
        <div
          className="
              absolute
              left-0
              top-full
              z-50
              mt-1
              w-full
              overflow-hidden
              rounded-md
              border
              bg-white
              shadow-lg
            "
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);

                setOpen(false);
              }}
              className={`
                w-full
                px-3
                py-2
                text-left
                text-sm
                hover:bg-muted
                ${option.value === value ? "bg-muted font-medium" : ""}
                `}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Select;
