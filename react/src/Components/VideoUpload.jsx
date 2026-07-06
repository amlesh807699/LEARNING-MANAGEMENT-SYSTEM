import { memo } from "react";

const VideoUpload = memo(
  ({ video, handleVideoChange }) => {
    return (
      <div>
        <label className="block font-semibold mb-3">
          Upload Video
        </label>

        <label className="block border-2 border-dashed border-indigo-300 rounded-3xl p-10 text-center cursor-pointer hover:bg-indigo-50 transition">

          <div className="text-6xl mb-3">
            🎥
          </div>

          <h3 className="font-bold">
            Drop video here
          </h3>

          <p className="text-slate-500 mt-2">
            Click to browse files
          </p>

          {video && (
            <div className="mt-4 inline-block bg-green-100 text-green-700 px-4 py-2 rounded-xl">
              {video.name}
            </div>
          )}

          <input
            type="file"
            accept="video/*"
            className="hidden"
            onChange={handleVideoChange}
          />
        </label>
      </div>
    );
  }
);

export default VideoUpload;