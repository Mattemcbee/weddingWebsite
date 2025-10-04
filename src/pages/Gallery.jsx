import React from "react";

export default function Gallery() {
  return (
    <section
      className="relative h-screen w-screen overflow-hidden"
      style={{
        backgroundImage: "url('/wedding4.gif')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container mx-auto h-full flex flex-col justify-center px-8">
        <div className="row w-full justify-center">
          <div className="col text-center backdrop-brightness-50 p-10 rounded-3xl border-8 border-blue-400 bg-blue-500/30 animate-pulse">
            <marquee behavior="scroll" direction="right" scrollamount="8">
              📸 Gallery of Love 📸
            </marquee>
            <p className="mt-10 text-2xl text-white animate-bounce">
              Relive our awkward poses 💞✨
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
