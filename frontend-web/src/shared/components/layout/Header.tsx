import { LogOut } from "lucide-react";

import { useAuth } from "@/app/providers/AuthProvider";

export default function Header() {
  const { logout } = useAuth();

  return (
    <header
      className="
            h-16
            border-b
            flex
            items-center
            justify-between
            px-6
            bg-white
        "
    >
      <h2 className="font-semibold">Dashboard</h2>

      <button
        onClick={logout}
        className="
                    flex
                    items-center
                    gap-2
                    text-red-600
                "
      >
        <LogOut size={18} />
        Logout
      </button>
    </header>
  );
}
