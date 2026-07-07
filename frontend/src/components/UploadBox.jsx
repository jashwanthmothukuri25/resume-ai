import Dashboard from "./Dashboard";
import LoadingScreen from "./LoadingScreen";
import downloadPDF from "../utils/downloadPDF";

const UploadBox = ({
  analysis,
  setAnalysis,
  setSelectedFile,
  loading,
}) => {
  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-12">
        <LoadingScreen />
      </section>
    );
  }

  if (!analysis) return null;

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <Dashboard analysis={analysis} />

      <div className="flex flex-wrap justify-center gap-5 mt-10">

        <button
          onClick={() => downloadPDF(analysis)}
          className="bg-green-500 hover:bg-green-400 px-8 py-4 rounded-xl font-bold text-white transition-all duration-300 hover:scale-105"
        >
          📄 Download Report
        </button>

        <button
          onClick={() => {
            setAnalysis(null);
            setSelectedFile(null);

            document
              .getElementById("upload-card")
              ?.scrollIntoView({
                behavior: "smooth",
              });
          }}
          className="bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl font-bold text-white transition-all duration-300 hover:scale-105"
        >
          🔄 Analyze Another Resume
        </button>

      </div>

    </section>
  );
};

export default UploadBox;