import {
  Home,
  ShoppingCart,
  Package,
  Boxes,
  Users,
  Truck,
  FileText,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: Home,
  },
  {
    name: "Sales",
    path: "/sales",
    icon: ShoppingCart,
  },
  {
    name: "Products",
    path: "/products",
    icon: Package,
  },
  {
    name: "Inventory",
    path: "/inventory",
    icon: Boxes,
  },
  {
    name: "Suppliers",
    path: "/suppliers",
    icon: Truck,
  },
  {
    name: "Customers",
    path: "/customers",
    icon: Users,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: FileText,
  },
];

export default function Sidebar() {
  return (
    <aside
      className="
            w-64
            min-h-screen
            bg-green-700
            text-white
            p-4
        "
    >
      <h1
        className="
                text-2xl
                font-bold
                mb-8
            "
      >
        GreenPOS
      </h1>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `
                                        flex
                                        items-center
                                        gap-3
                                        px-3
                                        py-2
                                        rounded-md
                                        ${
                                          isActive
                                            ? "bg-green-800"
                                            : "hover:bg-green-600"
                                        }
                                        `
              }
            >
              <Icon size={20} />

              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
