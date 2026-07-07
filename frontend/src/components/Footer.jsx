import {
  FaGithub,
  FaLinkedin,
  FaRobot,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-8">

      <div className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          {/* Left */}

          <div>
            <h2 className="text-2xl font-bold text-cyan-400">
              ResumeAI
            </h2>

            <p className="text-slate-400 text-sm">
              Smart Resume Analysis powered by AI.
            </p>
          </div>

          {/* Center */}

          <div className="text-center">
            <p className="text-slate-500 text-sm">
              Built by
            </p>

            <h3 className="text-lg font-semibold text-cyan-400">
              Jashwanth Mothukuri
            </h3>

            <p className="text-slate-500 text-xs mt-1">
              © 2026 All Rights Reserved
            </p>
          </div>

          {/* Right */}

          <div className="flex gap-5 text-2xl">

            <FaGithub className="cursor-pointer hover:text-cyan-400 transition" />

            <FaLinkedin className="cursor-pointer hover:text-cyan-400 transition" />

            <FaRobot className="cursor-pointer hover:text-cyan-400 transition" />

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;