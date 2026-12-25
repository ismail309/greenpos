import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  Warehouse,
  ShoppingCart,
  UserCog,
  Receipt,
  Users,
  Wallet,
  ChartBar,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },

  {
    title: "POS",
    icon: ShoppingCart,
    path: "/pos",
  },

  {
    title: "Products",
    icon: Package,
    path: "/products",
  },

  {
    title: "Inventory",
    icon: Warehouse,
    path: "/inventory",
  },

  {
    title: "Expenses",
    icon: Receipt,
    path: "/expenses",
  },

  {
    title: "Employees",
    icon: Users,
    path: "/employees",
  },

  {
    title: "Salaries",
    icon: Wallet,
    path: "/salaries",
  },

  {
    title: "Reports",
    icon: ChartBar,
    path: "/reports",
  },

  {
    title: "Users",
    icon: UserCog,
    path: "/users",
    adminOnly: true,
  },
];

type SidebarProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
};

function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="
            fixed
            inset-0
            z-40
            bg-black/40
            lg:hidden
          "
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`
          fixed
          inset-y-0
          left-0
          z-50

          flex
          w-64
          flex-col

          bg-green-900
          px-4

          text-white

          transition-transform
          duration-300

          lg:static
          lg:translate-x-0

          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Brand */}
        <div
          className="
            flex
            h-16
            items-center
            gap-3
            border-b
            border-white/20
          "
        >
          <div
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-lg
              bg-white
              text-sm
              font-bold
              text-green-900
            "
          >
            GP
          </div>

          <h2
            className="
              text-lg
              font-bold
            "
          >
            GreenPOS
          </h2>
        </div>

        {/* Navigation */}
        <nav
          className="
            flex-1
            py-5
          "
        >
          <ul
            className="
              space-y-1
            "
          >
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `
                        flex
                        items-center
                        gap-3

                        rounded-xl

                        px-3
                        py-2.5

                        text-sm
                        font-medium

                        transition-colors

                        ${
                          isActive
                            ? `
                              bg-white
                              text-green-900
                            `
                            : `
                              text-green-100
                              hover:bg-green-800
                            `
                        }
                      `
                    }
                  >
                    <Icon size={20} />

                    <span>{item.title}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div
          className="
            flex
            h-10
            items-center
            justify-center

            border-t
            border-white/20

            text-xs
            text-green-200
          "
        >
          GreenPOS · Version 1.0
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
