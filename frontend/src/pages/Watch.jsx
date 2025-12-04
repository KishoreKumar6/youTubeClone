// src/pages/Watch.jsx
export default function Watch() {
  return (
    <div className="p-6">
      <video controls className="w-full rounded-xl">
        <source src="your-video.mp4" />
      </video>
      <h1 className="text-lg font-bold mt-4">Video Title</h1>
    </div>
  );
}
