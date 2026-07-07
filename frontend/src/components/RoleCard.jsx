import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

function RoleCard({ role }) {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
      }}
      className="glass-card p-5 flex items-center gap-4"
    >
      <FiBriefcase className="text-cyan-400 text-2xl" />

      <h3 className="font-bold text-lg">
        {role}
      </h3>

    </motion.div>
  );
}

export default RoleCard;