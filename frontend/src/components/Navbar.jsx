import { FiFileText } from "react-icons/fi";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-xl bg-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <FiFileText className="text-white text-2xl" />
          </div>

          <div>
            <h1 className="text-3xl font-extrabold">
              Resume<span className="text-cyan-400">AI</span>
            </h1>

            <p className="text-slate-400 text-xs">
              AI Resume Analyzer
            </p>
          </div>

        </div>

        {/* Button */}
        <button
          onClick={() =>
            document
              .getElementById("upload-card")
              ?.scrollIntoView({
                behavior: "smooth",
              })
          }
          className="hidden md:block bg-cyan-500 hover:bg-cyan-400 px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105"
        >
          Get Started
        </button>

      </div>
    </nav>
  );
}

export default Navbar;