import { motion } from "framer-motion";
import {
  FiUploadCloud,
  FiCheckCircle,
  FiTrendingUp,
} from "react-icons/fi";

function Hero({
  selectedFile,
  handleFileChange,
  handleUpload,
}) {
  return (
    <section className="max-w-7xl mx-auto min-h-[85vh] px-6 lg:px-10 py-16 flex items-center">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">

        {/* LEFT SIDE */}

        <motion.div
          className="max-w-xl"
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-cyan-500/20 text-cyan-300 px-5 py-2 rounded-full text-sm border border-cyan-500/40">
            🚀 AI Powered Resume Analyzer
          </span>

          <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
            Build a
            <span className="text-cyan-400"> Resume</span>
            <br />
            That Gets
            <span className="text-cyan-400"> Hired</span>
          </h1>

          <p className="text-slate-400 text-lg mt-8 leading-9">
            Upload your resume and receive an AI-powered ATS score,
            detailed suggestions, missing skills, and personalized
            career recommendations within seconds.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("upload-card")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="mt-10 glow-btn bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-2xl text-lg font-bold shadow-xl shadow-cyan-500/30 transition-all duration-300 hover:scale-105"
          >
            Analyze My Resume →
          </button>
        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          className="flex flex-col gap-6 w-full"
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >

          {/* FEATURES */}

          <div className="glass-card p-8">

            <div className="space-y-7">

              <div className="flex items-center gap-5">
                <FiUploadCloud className="text-cyan-400 text-5xl" />

                <div>
                  <h3 className="text-2xl font-bold">
                    Upload Resume
                  </h3>

                  <p className="text-slate-400">
                    Secure PDF Upload
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <FiTrendingUp className="text-green-400 text-5xl" />

                <div>
                  <h3 className="text-2xl font-bold">
                    ATS Analysis
                  </h3>

                  <p className="text-slate-400">
                    AI Powered Insights
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <FiCheckCircle className="text-yellow-400 text-5xl" />

                <div>
                  <h3 className="text-2xl font-bold">
                    Instant Suggestions
                  </h3>

                  <p className="text-slate-400">
                    Improve Resume Score
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* UPLOAD CARD */}

          <div
            id="upload-card"
            className="glass-card p-8 w-full"
          >

            <h2 className="text-4xl font-black text-center mb-4">
              Upload Your Resume
            </h2>

            <p className="text-slate-400 text-center mb-8">
              Upload your PDF and get AI-powered analysis instantly.
            </p>

            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="w-full"
            />

            {selectedFile && (
              <p className="mt-5 text-center text-green-400">
                📄 {selectedFile.name}
              </p>
            )}

            <button
              onClick={handleUpload}
              disabled={!selectedFile}
              className={`mt-8 w-full py-4 rounded-xl text-lg font-bold transition-all duration-300 ${
                selectedFile
                  ? "bg-cyan-500 hover:bg-cyan-400 hover:scale-105 glow-btn"
                  : "bg-slate-700 cursor-not-allowed"
              }`}
            >
              🚀 Analyze Resume
            </button>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;