import React from "react";
import timelineBg from "../gifs/weddingGif2.gif";

export default function Venue() {
  const events = [
    { day: "Friday 🕌", time: "5pm - 9pm", activity: "Henna", color: "#ff69b4" },
    { day: "Saturday 🕌", time: "11am - 1pm", activity: "Games", color: "#ffcc00" },
    { day: "Saturday 🕌", time: "1pm - 3pm", activity: "Pictures", color: "#00ff00" },
    { day: "Saturday 🕌", time: "3pm - Midnight", activity: "Beer 🍺", color: "#00bfff" },
    { day: "Sunday 🕌", time: "11am - 1pm", activity: "Wedding Ceremony 💍", color: "#a020f0" },
    { day: "Sunday 🕌", time: "1pm - 3pm", activity: "Pictures 📸", color: "#ff1493" },
  ];

  return (
    <section className="venue-section" style={{ backgroundImage: `url(${timelineBg})` }}>
      {/* Marquee */}
      <div className="marquee-container">
        <marquee behavior="scroll" direction="right" scrollamount="8" className="marquee-text">
          🌸 Wedding Timeline 🌸
        </marquee>
      </div>

      {/* Timeline container */}
      <div className="timeline-container">
        {/* Vertical line */}
        <div className="timeline-line"></div>

        {/* Timeline events */}
        {events.map((event, index) => (
          <div key={index} className={`timeline-event ${index % 2 === 0 ? "left" : "right"}`}>
            <div
              className="timeline-circle"
              style={{ backgroundColor: event.color, boxShadow: `0 0 20px ${event.color}` }}
            ></div>
            <div className="timeline-box" style={{ borderColor: event.color }}>
              <p className="event-day">{event.day}</p>
              <p className="event-time">{event.time}</p>
              <p className="event-activity">{event.activity}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
