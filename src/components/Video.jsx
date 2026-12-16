
import React from "react";
import "./Video.css";

const VIDEO_SRC = "https://www.youtube.com/watch?v=-8C_2BBVWk8";

function getYouTubeId(src) {
  if (!src) return null;

  try {
    const url = new URL(src);
    const host = url.hostname.replace("www.", "");

    if (host === "youtu.be") {
      return url.pathname.slice(1).split("/")[0];
    }

    if (host.includes("youtube.com")) {
      if (url.searchParams.get("v")) {
        return url.searchParams.get("v");
      }

      const parts = url.pathname.split("/");

      if (parts.includes("embed")) {
        return parts[parts.indexOf("embed") + 1];
      }

      if (parts.includes("shorts")) {
        return parts[parts.indexOf("shorts") + 1];
      }
    }

    return null;
  } catch {
    return null;
  }
}

function Video({ src = VIDEO_SRC }) {
  const videoId = getYouTubeId(src);

  return (
    <div className="birthday-video-page">
      <div className="video-decoration">♡</div>

      <h1 className="video-heading">
        A Special Video For You 💗
      </h1>

      <p className="video-subtitle">
        Some moments are worth watching again and again ✨
      </p>

      <div className="video-frame">
        {videoId ? (
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            title="Birthday Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <p>Invalid YouTube video URL 💔</p>
        )}
      </div>

      <p className="video-footer">
        Made with love, just for you 🎀
      </p>
    </div>
  );
}

export default Video;
