import React, { useRef, useState } from "react";
import timelineBg from "../gifs/weddingGif1.gif";
import bollywood from "../gifs/bollywoodSong.mp3";

export default function Home() {
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      if (!audioRef.current.muted) {
        audioRef.current.play(); // ensure playback starts if needed
      }
      setIsMuted(audioRef.current.muted);
    }
  };

  return (
    <section
      className="relative h-screen w-screen overflow-hidden"
      style={{
        backgroundImage: `url(${timelineBg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Background music */}
      <audio ref={audioRef} autoPlay loop muted>
        <source src={bollywood} type="audio/mpeg" />
      </audio>

      {/* Mute/Unmute button fixed bottom-right */}
      <button
        onClick={toggleMute}
        className="fixed bottom-4 right-4 px-4 py-2 bg-gradient-to-r from-pink-400 via-yellow-300 to-red-500 text-white font-bold rounded-full shadow-2xl animate-pulse z-50"
      >
        {isMuted ? "🔊 Unmute" : "🔇 Mute"}
      </button>

      {/* Marquee */}
      <div className="absolute top-10 w-full text-center z-40">
        <marquee behavior="scroll" direction="left" scrollamount="8" className="py-5">
          <span className="rainbow-text marqueeText">
            💥✨🌸 Welcome to Matt & Panna’s Wedding 🌸✨💥
          </span>
        </marquee>
      </div>

      {/* Bottom text */}
      <div className="bottomText z-40">
        <p className="dateText">May 8th-10th, 2026</p>
        <p className="quoteText">“Two hearts, one forever.” 💞</p>
      </div>

      {/* Styles */}
      <style jsx>{`
        .marqueeText {
          font-size: 30px;
          font-family: 'Comic Sans MS', cursive, sans-serif;
        }

        .rainbow-text {
          animation: rainbow 3s linear infinite;
        }

        @keyframes rainbow {
          0%   { color: red; }
          14%  { color: orange; }
          28%  { color: yellow; }
          42%  { color: green; }
          57%  { color: blue; }
          71%  { color: indigo; }
          85%  { color: violet; }
          100% { color: red; }
        }

        .bottomText {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
        }

        .quoteText {
          font-size: 30px;
          font-family: 'Comic Sans MS', cursive, sans-serif;
          color: #fff;
          text-shadow:
            0 0 5px #ff00ff,
            0 0 10px #ff00ff,
            0 0 20px #ff00ff,
            0 0 40px #ff69b4,
            0 0 80px #ff69b4;
          animation: flicker 1.5s infinite;
        }

        @keyframes flicker {
          0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% { opacity: 1; }
          20%, 22%, 24%, 55% { opacity: 0.6; }
        }

        .dateText {
          font-size: 50px;
          font-family: 'Comic Sans MS', cursive, sans-serif;
          color: #FFFFFF;
          text-shadow:
            0 0 5px #00ffff,
            0 0 10px #00ffff,
            0 0 20px #ff00ff,
            0 0 40px #ff00ff;
          animation: pulseGlow 2s infinite alternate;
        }

        @keyframes pulseGlow {
          0% {
            transform: scale(1);
            text-shadow:
              0 0 5px #00ffff,
              0 0 10px #00ffff,
              0 0 20px #ff00ff,
              0 0 40px #ff00ff;
          }
          50% {
            transform: scale(1.2);
            text-shadow:
              0 0 10px #ff69b4,
              0 0 20px #ff69b4,
              0 0 30px #ff00ff,
              0 0 50px #ff00ff;
          }
          100% {
            transform: scale(1);
            text-shadow:
              0 0 5px #00ffff,
              0 0 10px #00ffff,
              0 0 20px #ff00ff,
              0 0 40px #ff00ff;
          }
        }
      `}</style>
    </section>
  );
}
