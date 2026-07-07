import { motion } from "framer-motion";

function SkillChip({ text, type = "success" }) {
  let styles = "";

  switch (type) {
    case "danger":
      styles =
        "border-red-500 bg-red-500/10 text-red-300 hover:bg-red-500/20";
      break;

    case "warning":
      styles =
        "border-yellow-500 bg-yellow-500/10 text-yellow-300 hover:bg-yellow-500/20";
      break;

    case "success":
    default:
      styles =
        "border-cyan-500 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20";
      break;
  }

  return (
    <motion.div
      whileHover={{
        scale: 1.08,
        y: -3,
      }}
      whileTap={{
        scale: 0.96,
      }}
      transition={{
        duration: 0.2,
      }}
      className={`
        ${styles}
        px-5
        py-3
        rounded-xl
        border
        font-semibold
        text-center
        cursor-default
        transition-all
        shadow-lg
      `}
    >
      {text}
    </motion.div>
  );
}

export default SkillChip;