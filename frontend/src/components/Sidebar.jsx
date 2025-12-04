import {
  Home,
  Flame,
  Music,
  Film,
  Gamepad2,
  Newspaper,
  Trophy,
  GraduationCap,
  Shirt,
  Clock,
  List,
  ThumbsUp,
  History,
  Library,
  Youtube,
  Settings,
  Flag,
  HelpCircle,
  MessageSquare,
  Bolt,
  Layers,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

export default function Sidebar({ isMini }) {
  const mainMenu = [
    { label: "Home", icon: <Home className="w-6 h-6" />, active: true },
    { label: "Shorts", icon: <Bolt className="w-6 h-5" /> },
    // { label: "Subscriptions", icon: <Layers className="w-6 h-6" /> },
  ];

  const youMenu = [
    { label: "Library", icon: <Library className="w-6 h-6" /> },
    { label: "History", icon: <History className="w-6 h-6" /> },
    { label: "Playlists", icon: <List className="w-6 h-6" /> },
    { label: "Watch later", icon: <Clock className="w-6 h-6" /> },
    { label: "Liked videos", icon: <ThumbsUp className="w-6 h-6" /> },
  ];

  const exploreMenu = [
    { label: "Trending", icon: <Flame className="w-6 h-6" /> },
    { label: "Music", icon: <Music className="w-6 h-6" /> },
    { label: "Movies", icon: <Film className="w-6 h-6" /> },
    { label: "Gaming", icon: <Gamepad2 className="w-6 h-6" /> },
    { label: "News", icon: <Newspaper className="w-6 h-6" /> },
    { label: "Sports", icon: <Trophy className="w-6 h-6" /> },
    { label: "Learning", icon: <GraduationCap className="w-6 h-6" /> },
    { label: "Fashion & Beauty", icon: <Shirt className="w-6 h-6" /> },
  ];

  const moreMenu = [
    {
      label: "YouTube Premium",
      icon: <Youtube className="w-6 h-6 text-red-500" />,
    },
    {
      label: "YouTube Music",
      icon: <Music className="w-6 h-6 text-red-500" />,
    },
    { label: "YouTube Kids", icon: <Music className="w-6 h-6 text-red-500" /> },
  ];

  const settingsMenu = [
    { label: "Settings", icon: <Settings className="w-6 h-6" /> },
    { label: "Report history", icon: <Flag className="w-6 h-6" /> },
    { label: "Help", icon: <HelpCircle className="w-6 h-6" /> },
    { label: "Send feedback", icon: <MessageSquare className="w-6 h-6" /> },
  ];

  const subscriptions = [
    {
      name: "Vj Siddhu Vlogs",
      img: "https://i.pravatar.cc/40?img=12",
      live: false,
    },
    {
      name: "New Stories Boo...",
      img: "https://i.pravatar.cc/40?img=26",
      live: true,
    },
    { name: "WB Kids", img: "https://i.pravatar.cc/40?img=18", live: true },
    {
      name: "English Speeches",
      img: "https://i.pravatar.cc/40?img=30",
      live: true,
    },
    {
      name: "NewsTamil 24x7",
      img: "https://i.pravatar.cc/40?img=9",
      live: true,
    },
    {
      name: "TAMIL VOICE OVER",
      img: "https://i.pravatar.cc/40?img=11",
      live: false,
    },
    {
      name: "Tamil cinema",
      img: "https://i.pravatar.cc/40?img=32",
      live: false,
    },
  ];

  const mainMenu1 = [
    { label: "Home", icon: <Home className="w-6 h-6" /> },
    { label: "Shorts", icon: <Bolt className="w-6 h-6" /> },
    { label: "Subscriptions", icon: <Layers className="w-6 h-6" /> },
    { label: "You", icon: <Library className="w-6 h-6" /> },
  ];

  return (
    <aside
      className={`
        ${isMini ? "w-20" : "w-64"} 
        h-screen fixed top-14 left-0 bg-[#0f0f0f] 
        text-white overflow-y-auto sidebar-scroll px-2 
        transition-all duration-200
      `}
    >
      {/* MINI SIDEBAR MODE */}
      {isMini ? (
        <div className="mt-4 flex flex-col gap-6">
          {mainMenu1.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-[#222222] cursor-pointer"
            >
              {item.icon}
              <span className="text-[10px] text-center">{item.label}</span>
            </div>
          ))}
        </div>
      ) : (
        <>
          {" "}
          {/* MAIN MENU */}
          <div className="mt-2">
            {mainMenu.map((item, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-4 p-2 rounded-xl cursor-pointer hover:bg-[#222222] ${
                  item.active ? "bg-[#272727] text-white" : "text-white"
                }`}
              >
                {item.icon}
                <span className="text-sm">{item.label}</span>
              </div>
            ))}
          </div>
          <div className="my-3 border-t border-[#333]"></div>
          {/* YOU SECTION */}
          <div className="px-2">
            <p className="text-sm text-white font-bold">You</p>
            <div className="mt-3">
              {youMenu.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 p-2 rounded-lg hover:bg-[#222222] cursor-pointer text-white"
                >
                  {item.icon}
                  <span className="text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="my-3 border-t border-[#333]"></div>
          {/* SUBSCRIPTIONS */}
          <div className="px-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-white">Subscriptions</p>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>

            <div className="mt-3">
              {subscriptions.map((s, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-2 rounded-lg hover:bg-[#222222] cursor-pointer text-white"
                >
                  <div className="flex items-center gap-3">
                    <img src={s.img} className="w-6 h-6 rounded-full" />
                    <span className="text-sm truncate">{s.name}</span>
                  </div>
                  {s.live ? (
                    <span className="text-[10px] text-red-400">●</span>
                  ) : (
                    <span className="text-[10px] text-blue-400">●</span>
                  )}
                </div>
              ))}
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#222222] cursor-pointer text-white">
                <ChevronDown className="w-4 h-4" />
                <span className="text-sm">Show more</span>
              </div>
            </div>
          </div>
          <div className="my-3 border-t border-[#333]"></div>
          {/* EXPLORE SECTION */}
          <div className="px-2">
            <p className="text-sm font-bold text-white">Explore</p>
            <div className="mt-3">
              {exploreMenu.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 p-2 rounded-lg hover:bg-[#222222] cursor-pointer text-white"
                >
                  {item.icon}
                  <span className="text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="my-3 border-t border-[#333]"></div>
          {/* MORE FROM YOUTUBE */}
          <div className="px-2">
            <p className="text-sm font-bold text-white">More from YouTube</p>
            <div className="mt-3">
              {moreMenu.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 p-2 rounded-lg hover:bg-[#222222] cursor-pointer text-white"
                >
                  {item.icon}
                  <span className="text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="my-3 border-t border-[#333]"></div>
          {/* SETTINGS */}
          <div className="px-2">
            {settingsMenu.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 p-2 rounded-lg hover:bg-[#222222] cursor-pointer text-white"
              >
                {item.icon}
                <span className="text-sm">{item.label}</span>
              </div>
            ))}
          </div>
          {/* Footer links */}
          <div className="my-4 px-2 text-xs text-gray-400 leading-5">
            <p>
              About Press Copyright Contact us Creators Advertise Developers
            </p>
            <p>
              Terms Privacy Policy & Safety How YouTube works Test new features
            </p>
            <p className="mt-2">© 2025 Google LLC</p>
          </div>
          {/* Extra bottom spacing */}
          <div className="h-10"></div>
        </>
      )}
    </aside>
  );
}
