import { motion } from "framer-motion";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function ScoreCard({ score }) {
  let color = "#ef4444"; // Red

  if (score >= 80) {
    color = "#22c55e"; // Green
  } else if (score >= 60) {
    color = "#06b6d4"; // Cyan
  } else if (score >= 40) {
    color = "#f59e0b"; // Yellow
  }

  let message = "Needs Improvement";

  if (score >= 80) {
    message = "Excellent Resume";
  } else if (score >= 60) {
    message = "Good Resume";
  } else if (score >= 40) {
    message = "Average Resume";
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="glass-card p-10 rounded-3xl"
    >
      <h2 className="text-4xl font-bold text-center mb-10">
        ATS Score
      </h2>

      <div className="flex flex-col items-center">

        <div className="w-56 h-56">

          <CircularProgressbar
            value={score}
            text={`${score}%`}
            styles={buildStyles({
              pathColor: color,
              textColor: "#ffffff",
              trailColor: "#1e293b",
              textSize: "16px",
            })}
          />

        </div>

        <h3
          className="text-3xl font-bold mt-8"
          style={{ color }}
        >
          {message}
        </h3>

        <p className="text-slate-400 mt-3 text-center max-w-lg">
          This score estimates how well your resume may perform
          with an Applicant Tracking System (ATS). Improving the
          missing skills and suggestions can significantly
          increase your chances of getting shortlisted.
        </p>

      </div>
    </motion.div>
  );
}

export default ScoreCard;