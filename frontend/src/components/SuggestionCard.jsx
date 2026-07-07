import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

function SuggestionCard({ text }) {
  return (
    <motion.div
      whileHover={{
        y: -5,
      }}
      className="glass-card p-5 flex gap-4 items-start"
    >
      <FiCheckCircle className="text-yellow-400 text-2xl mt-1" />

      <p className="text-slate-300">
        {text}
      </p>

    </motion.div>
  );
}

export default SuggestionCard;