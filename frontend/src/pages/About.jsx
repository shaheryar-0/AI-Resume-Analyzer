const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-white p-8 rounded-xl shadow">
          <h1 className="text-4xl font-bold mb-6">
            About AI Resume Analyzer
          </h1>

          <p className="text-gray-600 leading-8">
            AI Resume Analyzer is a MERN Stack application designed to help
            job seekers improve their resumes. Users can upload PDF resumes,
            receive ATS-based analysis, identify missing skills, and track
            their resume performance over time.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            The platform uses React.js, Node.js, Express.js, MongoDB Atlas,
            PDF parsing, and ATS keyword matching to provide intelligent
            resume insights.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;