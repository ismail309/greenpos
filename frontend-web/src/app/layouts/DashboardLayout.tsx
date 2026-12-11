import { Outlet } from "react-router-dom";

import Sidebar from "@/shared/components/layout/Sidebar";
import Header from "@/shared/components/layout/Header";

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <main className="p-6 bg-slate-50 min-h-[calc(100vh-64px)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
