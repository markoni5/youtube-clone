import { Link } from "react-router-dom";
import SmartDisplayOutlinedIcon from "@mui/icons-material/SmartDisplayOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import thumbnail1 from "../assets/thumbnail1.png";

export default function Navbar({ setSidebar }) {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 shadow-md  bg-slate-950 text-white ">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left: Menu + Logo */}
        <div className="flex items-center space-x-3">
          {/* Hamburger Icon: visible on mobile, hidden on md+ */}
          <button
            onClick={() => setSidebar((prev) => !prev)}
            className="hidden lg:block p-2 rounded"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <Link to="/" className="flex items-center space-x-2">
            <SmartDisplayOutlinedIcon className="text-red-600" />
            <span className="font-bold text-lg">MarkaTube</span>
          </Link>
        </div>

        {/* Center: Search (hidden on mobile, visible on md+) */}
        <div className="hidden md:flex flex-1 justify-center px-4">
          <div className="mr-20 flex items-center w-full md:w-96 lg:w-md px-4 py-2 rounded-full border border-gray-300 text-sm focus-within:ring-2 focus-within:ring-blue-500">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 bg-transparent outline-none "
            />
            <SearchOutlinedIcon />
          </div>
        </div>

        {/* Right: Profile Avatar */}
        <div className="cursor-pointer">
          <img
            src={thumbnail1}
            alt="profile"
            className="w-8 h-8 rounded-full border border-gray-300 "
          />
        </div>
      </div>
    </nav>
  );
}
