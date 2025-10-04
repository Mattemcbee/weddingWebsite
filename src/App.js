import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Venue from "./pages/Venue";
import Timeline from "./pages/Timeline";
import Gallery from "./pages/Gallery";
import RSVP from "./pages/RSVP";
// index.js
import './index.css';


export default function App() {
  return (
    <>
      <Navbar /> {/* fixed navbar */}
<div className="bg-pink-500 text-white p-4 m-4 font-bold animate-pulse">
  TEST TAILWIND
</div>

      <main className="font-['Comic_Sans_MS'] text-yellow-300">
        <section id="home" className="pt-24">
          <Home />
        </section>
        <section id="venue" className="pt-24">
          <Venue />
        </section>
        <section id="timeline" className="pt-24">
          <Timeline />
        </section>
        <section id="gallery" className="pt-24">
          <Gallery />
        </section>
        <section id="rsvp" className="pt-24">
          <RSVP />
        </section>
      </main>
    </>
  );
}
