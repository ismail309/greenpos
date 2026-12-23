import { useState } from "react";
import { Outlet } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="
        flex
        min-h-screen
        bg-gray-50
      "
    >
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Area */}
      <div
        className="
          flex
          flex-1
          flex-col
        "
      >
        {/* Header */}
        <Header setSidebarOpen={setSidebarOpen} />

        {/* Content */}
        <main
          className="
            flex-1
            p-6
          "
        >
          <Outlet />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}

export default MainLayout;
