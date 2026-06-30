const Hero = () => {
  return (
    <section className="min-h-[85vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              AI-Powered
              <span className="text-blue-600"> Resume Analyzer</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              Upload your resume, get ATS scores, identify missing skills,
              match against job descriptions, and receive AI-powered
              suggestions to improve your chances of getting hired.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                Analyze Resume
              </button>

              <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold mb-6">
              Resume Insights
            </h2>

            <div className="space-y-4">
              <div className="bg-gray-100 p-4 rounded-lg">
                ATS Score: <span className="font-bold">92%</span>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg">
                Job Match: <span className="font-bold">85%</span>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg">
                Missing Skills: Git, Docker
              </div>

              <div className="bg-gray-100 p-4 rounded-lg">
                AI Suggestions Available
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;