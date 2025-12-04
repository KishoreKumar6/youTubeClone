// import { useState } from "react";
import { topics } from "../content/content.js";

// src/components/TopicsBar.jsx
export default function TopicsBar() {
  // const [topicName, setTopicName] = useState("All");
  // const topics = [
  //   "All",
  //   "API",
  //   "Music",
  //   "Gaming",
  //   "Movies",
  //   "News",
  //   "Sports",
  //   "Learning",
  //   "Fashion",
  //   "Technology",
  //   "Live",
  //   "Podcasts",
  //   "Coding",
  //   "React",
  //   "Next.js",
  // ];

  return (
    <div className="bg-[#0f0f0f] text-white px-4 py-2 border-[#222]">
      <div className="flex gap-3 overflow-x-auto scrollbar-hide">
        {topics.map((topic, idx) => (
          <button
            key={idx}
            className="flex-shrink-0 px-4 py-1.5 bg-[#222] hover:bg-[#333] rounded-lg text-sm whitespace-nowrap "
            // onClick={() => setTopicName(topic)}
          >
            {topic}
          </button>
        ))}
      </div>
    </div>
  );
}
