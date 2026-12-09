
function Navbar() {
  return (
    <nav className="bg-white shadow-sm">

      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-extrabold text-gray-800">
          🌿 FreshMart
        </h1>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-7 text-sm font-semibold">

          <a href="#" className="text-lime-600">Home</a>
          <a href="#" className="text-gray-700 hover:text-lime-600">About</a>
          <a href="#" className="text-gray-700 hover:text-lime-600">Shop</a>
          <a href="#" className="text-gray-700 hover:text-lime-600">Pages</a>
          <a href="#" className="text-gray-700 hover:text-lime-600">Blog</a>
          <a href="#" className="text-gray-700 hover:text-lime-600">Contact</a>

        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">

          <button className="text-xl">♡</button>

          <button className="text-xl">🛒</button>

          <button className="bg-lime-600 hover:bg-lime-700 text-white px-5 py-3 text-xs font-bold rounded">
            GET A QUOTE
          </button>

        </div>

      </div>

    </nav>
  )
}

export default Navbar
