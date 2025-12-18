import { useState } from "react";
import Navbar from "./components/Navbar";
import SideMenu from "./components/SideMenu";
import Feed from "./components/Feed";

export default function HomePage() {
  const [sidebar, setSidebar] = useState(false);
  const [category, setCategory] = useState(0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      {/* Navbar */}
      <Navbar setSidebar={setSidebar} />

      {/* Main content */}
      <div className="flex w-full">
        {/* Sidebar: hidden on small screens, collapses on md+ */}
        <div
          className={`hidden md:block fixed left-0 top-16 h-[calc(100vh-4rem)]
            ${sidebar ? "w-44 md:w-64" : "w-16 md:w-20"}
            transition-all duration-200 shadow-md`}
        >
          <SideMenu
            sidebar={sidebar}
            category={category}
            setCategory={setCategory}
          />
        </div>

        {/* Feed expands depending on sidebar width */}
        <div
          className={`
            ${sidebar ? "md:ml-44" : "md:ml-16 "}
            flex-1 transition-all duration-300`}
        >
          <Feed category={category} />
        </div>
      </div>
    </div>
  );
}
