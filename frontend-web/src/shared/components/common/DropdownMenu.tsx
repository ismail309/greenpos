import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import type { ReactNode } from "react";

const DropdownMenu = DropdownMenuPrimitive.Root;

const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

const DropdownMenuContent = ({ children }: { children: ReactNode }) => {
  return (
    <DropdownMenuPrimitive.Content
      align="end"
      sideOffset={8}
      className="
        z-50
        min-w-[180px]
        rounded-lg
        border
        bg-white
        p-1
        shadow-lg
        animate-in
        fade-in-0
        zoom-in-95
      "
    >
      {children}
    </DropdownMenuPrimitive.Content>
  );
};

const DropdownMenuItem = ({
  children,
  onClick,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) => {
  return (
    <DropdownMenuPrimitive.Item
      onClick={onClick}
      className={`
        flex
        cursor-pointer
        items-center
        rounded-md
        px-3
        py-2
        text-sm
        outline-none
        transition
        hover:bg-muted
        focus:bg-muted
        ${className}
      `}
    >
      {children}
    </DropdownMenuPrimitive.Item>
  );
};

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
};
