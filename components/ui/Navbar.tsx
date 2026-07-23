export default function Navbar() {
  return (
    <nav className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        <img
        src="/logo.png"
        alt="Controlync"
        className="h-20 w-auto"
        />

        <div className="hidden md:flex gap-10 font-medium text-zinc-700">
        </div>

        <a
          href="#contact" // 
          className="bg-red-600 text-white px-6 py-3 rounded-lg inline-block"
        >
          Get In Touch
        </a>

      </div>
    </nav>
  )
}  