import { useState } from "react";
import API from "../api/authApi";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(null);
  const [foundSkills, setFoundSkills] = useState([]);
  const [missingSkills, setMissingSkills] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first");
      return;
    }

    const formData = new FormData();

    formData.append("resume", file);

    if (user?.email) {
      formData.append("userEmail", user.email);
    }

    try {
      const res = await API.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage(res.data.message);

      if (res.data.analysis) {
        setScore(res.data.analysis.score);
        setFoundSkills(res.data.analysis.foundSkills);
        setMissingSkills(res.data.analysis.missingSkills);
      }

      console.log("Extracted Resume Text:", res.data.text);

    } catch (error) {
      console.log(error);

      setMessage(
        error.response?.data?.message ||
        "Upload failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow w-full max-w-lg">

        <h1 className="text-2xl font-bold mb-4">
          Upload Resume
        </h1>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          onClick={handleUpload}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Upload
        </button>

        {message && (
          <p className="mt-3 text-center text-sm text-gray-700">
            {message}
          </p>
        )}

        {score !== null && (
          <div className="mt-6 border-t pt-4">

            <h2 className="text-xl font-bold mb-3">
              ATS Analysis
            </h2>

            <div className="mb-4">
              <p className="font-semibold">
                ATS Score: {score}/100
              </p>
            </div>

            <div className="mb-4">
              <h3 className="font-semibold mb-2">
                Found Skills
              </h3>

              <div className="flex flex-wrap gap-2">
                {foundSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">
                Missing Skills
              </h3>

              <div className="flex flex-wrap gap-2">
                {missingSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Upload;