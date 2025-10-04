import React from "react";

export default function RSVP() {
  return (
    <section
      className="h-screen flex flex-col justify-center items-center text-center text-4xl font-bold bg-fixed bg-center bg-cover relative"
      style={{ backgroundImage: "url('/wedding5.gif')" }}
    >
      <div className="backdrop-brightness-50 p-10 rounded-3xl border-8 border-red-400 bg-red-500/30 animate-pulse">
        <marquee behavior="scroll" direction="left" scrollamount="7">
          💌 RSVP 💌
        </marquee>
        <p className="mt-10 text-2xl text-white animate-bounce">
          RSVP before Auntie calls 😅
        </p>
      </div>
    </section>
  );
}
