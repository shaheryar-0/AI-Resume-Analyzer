import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/authApi";

const Dashboard = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        navigate("/login");
        return;
      }

      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);

      try {
        const res = await API.get(
          `/upload/history/${parsedUser.email}`
        );

        setAnalyses(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const latestScore =
    analyses.length > 0 ? analyses[0].score : "--";

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold">
            Welcome, {user?.name}
          </h1>

          <p className="text-gray-600 mt-2">
            AI Resume Analyzer Dashboard
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold text-gray-700">
              Resumes Uploaded
            </h3>

            <p className="text-4xl font-bold mt-4 text-blue-600">
              {analyses.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold text-gray-700">
              Latest ATS Score
            </h3>

            <p className="text-4xl font-bold mt-4 text-green-600">
              {latestScore}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold text-gray-700">
              Analyses Saved
            </h3>

            <p className="text-4xl font-bold mt-4 text-purple-600">
              {analyses.length}
            </p>
          </div>

        </div>

        {/* Upload Button */}
        <div className="mt-10 bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-semibold mb-2">
            Resume Analysis
          </h2>

          <p className="text-gray-600">
            Upload a new resume and receive ATS analysis.
          </p>

          <button
            onClick={() => navigate("/upload")}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Upload Resume
          </button>
        </div>

        {/* History Table */}
        <div className="mt-10 bg-white p-6 rounded-xl shadow">

          <h2 className="text-2xl font-semibold mb-4">
            Analysis History
          </h2>

          {loading ? (
            <p>Loading...</p>
          ) : analyses.length === 0 ? (
            <p>No resume analyses found.</p>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">
                    Resume
                  </th>

                  <th className="text-left p-3">
                    Score
                  </th>

                  <th className="text-left p-3">
                    Date
                  </th>
                </tr>
              </thead>

              <tbody>
                {analyses.map((analysis) => (
                  <tr
                    key={analysis._id}
                    className="border-b"
                  >
                    <td className="p-3">
                      {analysis.fileName}
                    </td>

                    <td className="p-3 font-semibold text-green-600">
                      {analysis.score}/100
                    </td>

                    <td className="p-3">
                      {new Date(
                        analysis.createdAt
                      ).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>

      </div>
    </div>
  );
};

export default Dashboard;