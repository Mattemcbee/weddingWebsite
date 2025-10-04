export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-pink-600 text-white flex justify-around py-4 z-50">
      <a href="#home">Home</a>
      <a href="#venue">Venue</a>
      <a href="#timeline">Timeline</a>
      <a href="#gallery">Gallery</a>
      <a href="#rsvp">RSVP</a>
    </nav>
  );
}
