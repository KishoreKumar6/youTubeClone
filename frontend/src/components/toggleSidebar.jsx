import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { useState } from "react";

export default function App() {
  const [isMini, setIsMini] = useState(false);
  console.log(isMini, "mini");

  return (
    <div className="flex">
      <Sidebar isMini={isMini} />
      <div className="flex-1">
        <Navbar toggleSidebar={() => setIsMini(!isMini)} />
      </div>
    </div>
  );
}
