import { useState } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import UploadBox from "./components/UploadBox";
import Footer from "./components/Footer";

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handles file selection
  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // Upload resume and get AI analysis
  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a PDF first.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", selectedFile);

    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/resume/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const cleanedAnalysis = response.data.analysis
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      const parsedAnalysis = JSON.parse(cleanedAnalysis);

      setAnalysis(parsedAnalysis);
    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen app-bg text-white">
      <Navbar />

      <Hero
        selectedFile={selectedFile}
        handleFileChange={handleFileChange}
        handleUpload={handleUpload}
      />

      <UploadBox
        analysis={analysis}
        setAnalysis={setAnalysis}
        setSelectedFile={setSelectedFile}
        loading={loading}
      />

      <Footer />
    </div>
  );
}

export default App;