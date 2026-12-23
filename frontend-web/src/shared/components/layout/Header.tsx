import { useEffect, useRef, useState } from "react";

import { Menu, ChevronDown, User, Settings, LogOut } from "lucide-react";

type HeaderProps = {
  setSidebarOpen: (open: boolean) => void;
};

function Header({ setSidebarOpen }: HeaderProps) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setUserMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header
      className="
        h-16
        border-b
        bg-white
        px-6
        flex
        items-center
        justify-between
      "
    >
      {/* Left Section */}
      <div
        className="
          flex
          items-center
          gap-4
        "
      >
        {/* Mobile Menu */}
        <button
          className="
            lg:hidden
            text-gray-600
          "
          onClick={() => setSidebarOpen(true)}
        >
          <Menu size={22} />
        </button>

        {/* Organization */}
        <div
          className="
            flex
            items-center
            gap-3
          "
        >
          {/* Logo */}
          <div
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-lg
              bg-green-100
              text-sm
              font-bold
              text-green-700
            "
          >
            GP
          </div>

          <div>
            <p
              className="
                text-sm
                font-semibold
                text-gray-800
              "
            >
              Punjab Vegitable & Fruits Shop
            </p>

            <p
              className="
                text-xs
                text-gray-500
              "
            >
              Main Branch, Collge Road, Lahore
            </p>
          </div>
        </div>
      </div>

      {/* User Section */}
      <div ref={userMenuRef} className="relative">
        <button
          onClick={() => setUserMenuOpen((prev) => !prev)}
          className="
            flex
            items-center
            gap-2
          "
        >
          {/* Avatar */}
          <div
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              bg-green-700
              text-sm
              font-semibold
              text-white
            "
          >
            AU
          </div>

          <div
            className="
              hidden
              sm:block
              text-left
            "
          >
            <p
              className="
                text-sm
                font-medium
              "
            >
              Admin
            </p>

            <p
              className="
                text-xs
                text-gray-500
              "
            >
              Owner
            </p>
          </div>

          <ChevronDown size={16} className="text-gray-500" />
        </button>

        {/* Dropdown */}
        {userMenuOpen && (
          <div
            className="
              absolute
              right-0
              mt-3
              w-52

              rounded-xl
              border
              bg-white

              shadow-lg

              overflow-hidden

              z-50
            "
          >
            {/* User Info */}
            <div
              className="
                px-4
                py-3
                border-b
              "
            >
              <p
                className="
                  font-semibold
                "
              >
                Admin User
              </p>

              <p
                className="
                  text-sm
                  text-gray-500
                "
              >
                admin@greenpos.com
              </p>
            </div>

            <button
              className="
                flex
                w-full
                items-center
                gap-3
                px-4
                py-2.5
                hover:bg-gray-50
              "
            >
              <User size={18} />
              Profile
            </button>

            <button
              className="
                flex
                w-full
                items-center
                gap-3
                px-4
                py-2.5
                hover:bg-gray-50
              "
            >
              <Settings size={18} />
              Settings
            </button>

            <button
              className="
                flex
                w-full
                items-center
                gap-3
                px-4
                py-2.5
                hover:bg-gray-50
              "
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
