import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import VideoGrid from "../components/VideoGrid";

export default function Home() {
  const [isMini, setIsMini] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  // console.log(searchTerm);

  return (
    <div className="min-h-screen">
      <Navbar
        toggleSidebar={() => setIsMini(!isMini)}
        isMini={isMini}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <Sidebar isMini={isMini} />
      <VideoGrid isMini={isMini} searchTerm={searchTerm} />
    </div>
  );
}
