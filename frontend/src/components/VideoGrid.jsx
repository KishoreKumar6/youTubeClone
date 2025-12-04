import { useEffect, useState } from "react";
import VideoCard from "./VideoCard";
import { topics } from "../content/content.js";

export default function VideoGrid({ isMini, searchTerm }) {
  const [videos, setVideos] = useState([]);
  const [topicName, setTopicName] = useState("All");
  const [threeVideo, setThreeVideos] = useState([]);
  console.log(topicName, "name");

  // API key placeholder
  // Dummy videos fallback
  // const dummyVideos = [
  //   {
  //     thumbnail: "https://picsum.photos/300/200",
  //     title:
  //       "React Crash Course for Beginners: Build Your First App Step by Step in Under 2 Hours",
  //     channel: "Code Academy",
  //   },
  //   {
  //     thumbnail: "https://picsum.photos/300/201",
  //     title:
  //       "Learn Tailwind CSS in Just 10 Minutes With Real-World Examples and Responsive Design Tricks",
  //     channel: "Tailwind Lab",
  //   },
  //   {
  //     thumbnail: "https://picsum.photos/300/202",
  //     title:
  //       "Next.js Tutorial: Master Server-Side Rendering, API Routes, and Dynamic Pages for Modern Web Apps",
  //     channel: "Dev World",
  //   },
  //   {
  //     thumbnail: "https://picsum.photos/300/203",
  //     title:
  //       "JavaScript Basics Explained Clearly: Variables, Functions, Loops, and ES6 Features You Must Know",
  //     channel: "JS Mastery",
  //   },
  //   {
  //     thumbnail: "https://picsum.photos/300/204",
  //     title:
  //       "CSS Animations Guide: Create Stunning Hover Effects, Smooth Transitions, and Eye-Catching Keyframes",
  //     channel: "Design Hub",
  //   },
  //   {
  //     thumbnail: "https://picsum.photos/300/205",
  //     title:
  //       "Advanced CSS Animations: Learn How to Combine Transforms, Timing Functions, and 3D Effects Like a Pro",
  //     channel: "Design Hub",
  //   },
  //   {
  //     thumbnail: "https://picsum.photos/300/206",
  //     title:
  //       "CSS Animations for Beginners: Step-by-Step Tutorial to Add Motion and Life to Your Web Projects",
  //     channel: "Design Hub",
  //   },
  //   {
  //     thumbnail: "https://picsum.photos/300/207",
  //     title:
  //       "Creative CSS Animations: Build Interactive Buttons, Loading Spinners, and Engaging UI Components",
  //     channel: "Design Hub",
  //   },
  //   {
  //     thumbnail: "https://picsum.photos/300/208",
  //     title:
  //       "Ultimate CSS Animation Tricks: From Simple Transitions to Complex Keyframe Sequences for Modern UI",
  //     channel: "Design Hub",
  //   },
  // ];

  const dummyVideos = [
    {
      thumbnail:
        "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=800&q=80", // laptop + code editor
      video:
        "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      title: "JavaScript Crash Course — Learn the Basics Fast",
      channel: "Code Academy",
    },
    {
      thumbnail:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg", // Elephants Dream cover
      video:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      title: "React Tutorial — Build Your First App Step by Step",
      channel: "Reactify",
    },
    {
      thumbnail:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80", // code on screen
      video:
        "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
      title: "Next.js 15 Guide — SSR, API Routes & Deployment",
      channel: "Dev World",
    },
    {
      thumbnail:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80", // dark theme IDE
      video:
        "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      title: "TailwindCSS Explained — Styling Modern Web Apps",
      channel: "Tailwind Lab",
    },
    {
      thumbnail:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80", // team coding
      video:
        "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      title: "MERN Stack Tutorial — Build Full Projects",
      channel: "Full Stack Hub",
    },
    {
      thumbnail:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80", // developer workspace
      video:
        "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      title: "Advanced JavaScript Concepts — Closures & Async",
      channel: "JS Mastery",
    },
    {
      thumbnail:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80", // laptop + code
      video: "https://samplelib.com/lib/preview/mp4/sample-3s.mp4",
      title: "How to Become a Software Engineer — Roadmap 2025",
      channel: "Career Boost",
    },
    {
      thumbnail:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80", // coding setup
      video: "https://samplelib.com/lib/preview/mp4/sample-12s.mp4",
      title: "Portfolio Projects with React + TailwindCSS",
      channel: "UI Master",
    },
    {
      thumbnail:
        "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=800&q=80", // AI + code concept
      video: "https://samplelib.com/lib/preview/mp4/sample-9s.mp4",
      title: "AI for Developers — Complete Guide 2025",
      channel: "AI Experts",
    },
  ];

  useEffect(() => {
    async function fetchVideos() {
      try {
        const query = searchTerm ? searchTerm : topicName;
        const res = await fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}&type=video&maxResults=30&key=AIzaSyB_yvQUqRxLVtWzQkSPYoEMgqYQZauhas`
        );
        const data = await res.json();

        if (data.items) {
          const formatted = data.items.map((item) => ({
            thumbnail: item.snippet.thumbnails.medium.url,
            title: item.snippet.title,
            channel: item.snippet.channelTitle,
          }));
          setVideos(formatted);
        } else {
          setVideos(dummyVideos);
        }
      } catch (error) {
        console.error("Error fetching videos:", error);
        setVideos(dummyVideos);
      }
    }

    fetchVideos();
  }, [topicName, searchTerm]);

  useEffect(() => {
    async function fetchVideos() {
      try {
        const query = searchTerm ? searchTerm : topicName;
        const res = await fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}&type=video&maxResults=6&key=AIzaSyB_yvQUqRxLVtWzQkSPYoEMgqYQZauhas`
        );
        const data = await res.json();

        if (data.items) {
          const formatted = data.items.map((item) => ({
            thumbnail: item.snippet.thumbnails.medium.url,
            title: item.snippet.title,
            channel: item.snippet.channelTitle,
          }));
          setThreeVideos(formatted);
        } else {
          setThreeVideos(dummyVideos);
        }
      } catch (error) {
        console.error("Error fetching videos:", error);
        setThreeVideos(dummyVideos);
      }
    }

    fetchVideos();
  }, [topicName, searchTerm]);

  // Dummy Shorts data
  const shorts = [
    {
      id: 1,
      thumb: "https://picsum.photos/1080/1920?random=1",
      video: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
      title:
        "The Multi Purpose Gadget That Can Change Your Daily Life Completely",
      views: "1.2M",
    },
    {
      id: 2,
      thumb: "https://picsum.photos/1080/1920?random=2",
      video:
        "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      title:
        "Dance Moves Compilation That Will Blow Your Mind With Incredible Energy",
      views: "850K",
    },
    {
      id: 3,
      thumb: "https://picsum.photos/1080/1920?random=3",
      video: "https://samplelib.com/lib/preview/mp4/sample-7s.mp4",
      title:
        "Quick Recipe For Busy People To Make Delicious Meals In Just 10 Minutes",
      views: "430K",
    },
    {
      id: 4,
      thumb: "https://picsum.photos/1080/1920?random=8",
      video: "https://samplelib.com/lib/preview/mp4/sample-15s.mp4",
      title:
        "Epic Fail Moments Captured On Camera That You Won’t Believe Happened",
      views: "2.1M",
    },
    {
      id: 5,
      thumb: "https://picsum.photos/1080/1920?random=5",
      video: "https://samplelib.com/lib/preview/mp4/sample-20s.mp4",
      title:
        "Travel Vlog Exploring Hidden Gems Around The World With Stunning Views",
      views: "690K",
    },
  ];

  return (
    <div>
      {/* {header} */}
      <div
        className={`bg-[#0f0f0f] sticky top-14 z-100 text-white px-4 py-2 border-[#222] ${
          isMini ? "ml-20" : "ml-66"
        }`}
      >
        <div className="flex gap-3 overflow-x-auto scrollbar-hide">
          {topics.map((topic, idx) => (
            <button
              key={idx}
              className={`flex-shrink-0 px-4 py-1.5 hover:cursor-pointer rounded-lg text-sm whitespace-nowrap ${
                topicName === topic
                  ? "bg-white text-black"
                  : "bg-[#222] hover:bg-[#333]"
              }`}
              onClick={() => setTopicName(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>
      {/* Featured videos row */}
      <div className={`${isMini ? "ml-20" : "ml-64"} p-6`}>
        <h2 className="text-white font-semibold mb-3">Featured</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {threeVideo.slice(3, 6).map((video, i) => (
            <VideoCard key={i} {...video} />
          ))}
        </div>
      </div>
{/* <div>quotaa exceed suucessfully to the code of the current original youtube </div> */}
      {/* Shorts row */}
      <div className={`${isMini ? "ml-20" : "ml-64"} px-6`}>
        <h2 className="text-white flex gap-3 font-semibold mb-3">
          <img
            src="https://freelogopng.com/images/all_img/1685030066youtube-shorts-icon.png"
            className="w-4  h-6"
          />
          <p className="text-xl">Shorts</p>
        </h2>
        <div className="flex overflow-x-auto scrollbar-hide mb-3">
          <div className="text-white mr-3 mt-2">
            <iframe
              width="560"
              height="390"
              src="https://www.youtube.com/embed/GcVtElYa17s?autoplay=1&mute=1"
              title="YouTube video player"
              frameBorder="0"
              allow=""
              allowFullScreen
              className="rounded-xl"
            ></iframe>
            {/* Title */}
            <p className="text-sm font-semibold text-white mt-2 line-clamp-2">
              JavaScript Crash Course — Learn the Basics Fast
            </p>
            <p className="text-sm text-gray-400 mt-1">Tailwind Lab</p>

            {/* Views */}
            <p className="text-sm text-gray-400 mt-1">1.2M views</p>
          </div>

          {shorts.map((short, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[280px] cursor-pointer hover:bg-white/10 p-3 rounded-2xl"
            >
              <div className="relative rounded-lg overflow-hidden group">
                {/* Hover Video */}
                <video
                  src={short.video}
                  muted
                  loop
                  playsInline
                  autoPlay={false} // explicit
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  onMouseEnter={(e) => {
                    e.target.currentTime = 0; // reset to start
                    e.target
                      .play()
                      .catch((err) => console.log("Play blocked:", err));
                  }}
                  onMouseLeave={(e) => {
                    e.target.pause();
                    e.target.currentTime = 0;
                  }}
                />

                {/* Thumbnail */}
                <img
                  src={short.thumb}
                  alt={short.title}
                  className="w-full h-[380px] object-cover transition-transform duration-300 group-hover:scale-[1.05] group-hover:opacity-0"
                />

                <span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
                  Shorts
                </span>
              </div>

              {/* Title */}
              <p className="text-sm font-semibold text-white mt-2 line-clamp-2">
                {short.title}
              </p>

              {/* Views */}
              <p className="text-sm text-gray-400 mt-1">
                {short.views ? `${short.views} views` : "6.8K views"}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Main video grid */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 p-3 ${
          isMini ? "ml-20" : "ml-64"
        }`}
      >
        {videos.map((video, i) => (
          <VideoCard key={i} {...video} video={video.video} />
        ))}
      </div>
    </div>
  );
}
