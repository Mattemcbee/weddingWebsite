import React from "react";
import timelineBg from "../gifs/weddingGif3.gif";

export default function Timeline() {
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
      <div className="container mx-auto h-full flex flex-col justify-center px-8">
        <div className="row w-full justify-center">
          <div className="col text-center backdrop-brightness-50 p-10 rounded-3xl border-8 border-purple-400 bg-purple-500/30 animate-pulse">
            <marquee behavior="scroll" direction="left" scrollamount="9">
              💃 Family 💃
            </marquee>
            <p className="timelineText">
              Matt son of Paul and Angela <br/>
              Panna Daughter of Jignesh and Dipika

            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
