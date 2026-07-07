import ScoreCard from "./ScoreCard";
import SkillChip from "./SkillChip";
import SuggestionCard from "./SuggestionCard";
import RoleCard from "./RoleCard";
import { motion } from "framer-motion";

function Dashboard({ analysis }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-16 space-y-10"
    >
      <h2 className="text-5xl font-black text-center">
        ATS Resume Analysis
      </h2>

      {/* ATS Score */}
      <ScoreCard score={analysis.atsScore} />

      {/* Strengths */}
      <div className="glass-card p-8">
        <h3 className="text-3xl font-bold text-green-400 mb-6">
          💪 Strengths
        </h3>

        <div className="flex flex-wrap gap-4">
          {analysis.strengths.map((skill, index) => (
            <SkillChip
              key={index}
              text={skill}
              type="success"
            />
          ))}
        </div>
      </div>

      {/* Missing Skills */}
      <div className="glass-card p-8">
        <h3 className="text-3xl font-bold text-red-400 mb-6">
          ❌ Missing Skills
        </h3>

        <div className="flex flex-wrap gap-4">
          {analysis.missingSkills.map((skill, index) => (
            <SkillChip
              key={index}
              text={skill}
              type="danger"
            />
          ))}
        </div>
      </div>

      {/* Suggestions */}
      <div className="glass-card p-8">
        <h3 className="text-3xl font-bold text-yellow-400 mb-6">
          💡 Suggestions
        </h3>

        <div className="space-y-4">
          {analysis.suggestions.map((item, index) => (
            <SuggestionCard
              key={index}
              text={item}
            />
          ))}
        </div>
      </div>

      {/* Best Roles */}
      <div className="glass-card p-8">
        <h3 className="text-3xl font-bold text-cyan-400 mb-6">
          💼 Best Roles
        </h3>

        <div className="grid md:grid-cols-2 gap-5">
          {analysis.bestRoles.map((role, index) => (
            <RoleCard
              key={index}
              role={role}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default Dashboard;