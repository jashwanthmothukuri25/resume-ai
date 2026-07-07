import { motion } from "framer-motion";
import { FiCpu } from "react-icons/fi";

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass-card p-12 text-center"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: "linear",
        }}
        className="inline-block"
      >
        <FiCpu className="text-7xl text-cyan-400 mx-auto" />
      </motion.div>

      <h2 className="text-3xl font-bold mt-8">
        AI is analyzing your resume...
      </h2>

      <p className="text-slate-400 mt-3">
        Please wait while we calculate your ATS score.
      </p>

      <div className="mt-10 w-full bg-slate-800 rounded-full h-4 overflow-hidden">

        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="h-full bg-cyan-500 rounded-full"
        />

      </div>

    </motion.div>
  );
}

export default LoadingScreen;