export default function Navbar() {
  return (
    <nav className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        <img
        src="/logo.png"
        alt="Controlync"
        className="h-32 w-auto"
        />

        <div className="hidden md:flex gap-10 font-medium text-zinc-700">
          <a href="#services">Services</a>
          <a href="#technologies">Technologies</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="bg-red-600 text-white px-6 py-3 rounded-lg">
          Get In Touch
        </button>

      </div>
    </nav>
  )
}