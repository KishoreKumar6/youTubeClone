import { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import { Volume2, VolumeOff, Settings } from "lucide-react";

// Utils to format views like YouTube
function formatViews(num) {
  if (!num) return "";
  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + "B";
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M";
  if (num >= 1_000) return (num / 1_000).toFixed(1) + "K";
  return num.toString();
}

function timeAgo(date) {
  if (!date) return "";
  const diff = Date.now() - new Date(date).getTime();
  const seconds = diff / 1000;

  const units = [
    { s: 60, label: "seconds" },
    { s: 60, label: "minutes" },
    { s: 24, label: "hours" },
    { s: 30, label: "days" },
    { s: 12, label: "months" },
  ];

  let count = seconds;
  let i = 0;

  while (i < units.length && count >= units[i].s) {
    count /= units[i].s;
    i++;
  }

  return `${Math.floor(count)} ${units[i]?.label || "years"} ago`;
}

export default function VideoCard({
  thumbnail,
  title,
  channel,
  views,
  publishedAt,
  channelImg,
  video,
}) {
  const [isHover, setIsHover] = useState(false);
  const [isShort, setIsShort] = useState(false); // detect shorts
  const videoRef = useRef(null);

  // Check if video is vertical (Shorts)
  useEffect(() => {
    if (!videoRef.current) return;

    const checkVideo = () => {
      const v = videoRef.current;
      if (v.videoHeight > v.videoWidth) {
        setIsShort(true);
      }
    };

    videoRef.current.onloadedmetadata = checkVideo;
  }, [video]);

  const handleMouseEnter = () => {
    setIsHover(true);

    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.muted = true;
        videoRef.current.play().catch(() => {});
      }
    }, 200);
  };

  const handleMouseLeave = () => {
    setIsHover(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  return (
    <div className="w-full">
      <div
        className="cursor-pointer hover:bg-white/10 transition-all duration-500 p-3 rounded-2xl"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Thumbnail / Video */}
        <div
          className={`relative overflow-hidden rounded-xl bg-[#181818] group w-full 
            ${isShort ? "h-[350px]" : "h-[200px]"} 
          `}
        >
          {/* Thumbnail */}
          {!isHover && (
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          )}

          {/* Video (Normal + Shorts) */}
          {isHover && video && (
            <div className="relative w-full h-full bg-black group">
              <video
                ref={videoRef}
                src={video}
                muted={isMuted}
                playsInline
                autoPlay
                loop
                className={`w-full h-full object-cover ${
                  isShort ? "object-contain bg-black" : ""
                }`}
                onTimeUpdate={() => {
                  const vid = videoRef.current;
                  if (vid) {
                    setCurrentTime(vid.currentTime);
                    setDuration(vid.duration);
                  }
                }}
              />

              {/* --- YOUTUBE STYLE CONTROL BAR --- */}
              <div
                className="
        absolute bottom-0 left-0 right-0 
        bg-gradient-to-t from-black/90 to-transparent 
        px-4 py-3 opacity-0 group-hover:opacity-100 
        transition-opacity duration-300
      "
              >
                {/* TIMELINE */}
                <div className="relative w-full h-0.5 bg-white/30 rounded-full cursor-pointer">
                  <div
                    className="absolute top-0 left-0 h-full bg-red-600 rounded-full"
                    style={{
                      width:
                        duration > 0
                          ? `${(currentTime / duration) * 100}%`
                          : "0%",
                    }}
                  ></div>
                </div>

                {/* BOTTOM CONTROLS ROW */}
                <div className="flex items-center justify-between mt-2 text-white">
                  {/* LEFT SIDE */}
                  <div className="flex items-center gap-4">
                    {/* Play/Pause */}
                    <button
                      onClick={() => {
                        const vid = videoRef.current;
                        if (!vid) return;
                        vid.paused ? vid.play() : vid.pause();
                      }}
                      className="text-xl"
                    >
                      {videoRef?.current?.paused ? (
                        "▶️"
                      ) : (
                        <Icon
                          icon="material-symbols:pause"
                          width="24"
                          height="24"
                        />
                      )}
                    </button>

                    {/* Time */}
                    <span className="text-xs opacity-90">
                      {Math.floor(currentTime)} / {Math.floor(duration)}s
                    </span>
                  </div>

                  {/* RIGHT SIDE */}
                  <div className="flex items-center gap-4">
                    {/* Mute */}
                    <button
                      onClick={() => {
                        const vid = videoRef.current;
                        if (vid) {
                          vid.muted = !vid.muted;
                          setIsMuted(vid.muted);
                        }
                      }}
                      className="text-xl hover:cursor-pointer"
                    >
                      {isMuted ? (
                        <Volume2 size={20} />
                      ) : (
                        <VolumeOff size={20} />
                      )}
                    </button>

                    {/* Settings Icon (dummy for now) */}
                    <span className="text-lg opacity-80 hover:cursor-pointer">
                      {" "}
                      <Settings size={18} />
                    </span>

                    {/* Fullscreen (optional) */}
                    <button
                      onClick={() => {
                        const vid = videoRef.current;
                        if (vid && vid.requestFullscreen) {
                          vid.requestFullscreen();
                        }
                      }}
                      className="text-lg hover:cursor-pointer"
                    >
                      ⛶
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Duration Badge for non-shorts */}
          {!isHover && !isShort && (
            <span className="absolute bottom-1.5 right-1.5 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
              12:34
            </span>
          )}
        </div>

        {/* Info Section */}
        {!isShort && (
          <div className="flex gap-3 mt-3">
            <img
              src={channelImg || "https://i.pravatar.cc/40"}
              alt={channel}
              className="w-9 h-9 rounded-full"
            />

            <div className="flex flex-col">
              <h3 className="text-white text-sm font-semibold leading-snug line-clamp-2 hover:text-[#f1f1f1]">
                {title}
              </h3>

              <p className="text-sm text-gray-400 hover:text-gray-300 mt-1">
                {channel}
              </p>

              <p className="text-sm text-gray-400 mt-1">
                {views ? `${formatViews(views)} views • ` : "6.8K views • "}
                {publishedAt ? timeAgo(publishedAt) : "2 days ago"}
              </p>
            </div>
          </div>
        )}

        {/* Shorts Title Only */}
        {isShort && (
          <p className="text-white text-sm font-semibold mt-2 line-clamp-2">
            {title}
          </p>
        )}
      </div>
    </div>
  );
}
