import { createBrowserRouter, Navigate } from "react-router-dom";

import LoginPage from "@/features/auth/pages/LoginPage";
import DashboardPage from "@/features/dashboard/pages/DashboardPage";

import MainLayout from "@/shared/components/layout/MainLayout";
import POSPage from "@/features/pos/pages/POSPage";
import ProductsPage from "@/features/products/pages/ProductsPage";
import InventoryPage from "@/features/inventory/pages/InventoryPage";
import ExpensesPage from "@/features/expenses/pages/ExpensesPage";
import EmployeesPage from "@/features/employees/pages/EmployeesPage";
import SalariesPage from "@/features/salaries/pages/SalariesPage";
import ReportsPage from "@/features/reports/pages/ReportsPage";
import UsersPage from "@/features/users/pages/UsersPage";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },

  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "/pos",
        element: <POSPage />,
      },
      {
        path: "products",
        element: <ProductsPage />,
      },
      {
        path: "inventory",
        element: <InventoryPage />,
      },
      {
        path: "expenses",
        element: <ExpensesPage />,
      },
      {
        path: "employees",
        element: <EmployeesPage />,
      },
      {
        path: "salaries",
        element: <SalariesPage />,
      },
      {
        path: "reports",
        element: <ReportsPage />,
      },
      {
        path: "users",
        element: <UsersPage />,
      },
    ],
  },
]);

export default router;
