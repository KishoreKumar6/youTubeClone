// src/components/Navbar.jsx
import { Menu, Bell, Search, Mic, Plus } from "lucide-react";
// import TopicsBar from "./TopicsBar";
// import { useState } from "react";

export default function Navbar({ toggleSidebar, searchTerm, setSearchTerm }) {
  // const [inputSearch, setInput] = useState("")

  return (
    <>
      <header className="flex items-center justify-between px-4 py-2 bg-[#0f0f0f] text-white sticky top-0 z-50">
        {/* Left section */}
        <div className="flex items-center gap-4">
          {/* 3 dash icon (menu) */}
          <button
            aria-label="Open menu"
            onClick={toggleSidebar}
            className="p-2 hover:cursor-pointer rounded-full hover:bg-[#272727]"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* YouTube logo */}
          <div className="flex items-center cursor-pointer w-30 relative">
            <img
              src="https://images.seeklogo.com/logo-png/27/2/youtube-logo-png_seeklogo-274107.png"
              alt="YouTube"
              className="h-8"
            />
            <p className="text-[18px] font-bold">Youtube</p>
            <span className="text-[10px] text-gray-400 absolute top-0 right-0">IN</span>
          </div>
        </div>

        {/* Middle section (input + search button + mic) */}
        <div className="flex items-center w-1/2 max-w-[600px]">
          <div className="flex items-center flex-1">
            <input
              type="text"
              placeholder="Search"
              className="
                w-[540px] bg-[#121212] text-sm px-4 py-2.5
                rounded-l-full border border-[#303030]
                outline-none placeholder-gray-400
                focus:border-[#3ea6ff]
              "
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              aria-label="Search"
              className="
                px-5 py-2.5 bg-[#222222] border border-l-0 border-[#303030]
                rounded-r-full hover:bg-[#303030] hover:cursor-pointer flex items-center justify-center
              "
            >
              <Search className="w-5 h-5 " />
            </button>
          </div>

          {/* Mic button */}
          <button
            aria-label="Voice search"
            className="ml-3 p-2.5 rounded-full hover:cursor-pointer bg-[#222222] hover:bg-[#303030] flex items-center justify-center"
          >
            <Mic className="w-5 h-5" />
          </button>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-5">
          <button className="flex hover:cursor-pointer items-center gap-2 px-4 py-1.5 bg-[#272727] hover:bg-[#3a3a3a] rounded-full text-sm">
            <Plus className="w-5 h-5" />
            Create
          </button>

          <button
            aria-label="Notifications"
            className="p-2 hover:cursor-pointer rounded-full hover:bg-[#272727]"
          >
            <Bell className="w-6 h-6" />
          </button>

          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="w-8 h-8 hover:cursor-pointer rounded-full"
          />
        </div>
      </header>

      {/* Topics bar below navbar */}
      {/* <div className={`sticky top-14 z-100 ${isMini ? "ml-20" : "ml-65"}`}>
        <TopicsBar />
      </div> */}
    </>
  );
}
