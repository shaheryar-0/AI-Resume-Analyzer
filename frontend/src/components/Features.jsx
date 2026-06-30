import {
  FaChartLine,
  FaRobot,
  FaBriefcase,
  FaFileAlt,
} from "react-icons/fa";

const features = [
  {
    icon: <FaChartLine size={30} />,
    title: "ATS Score",
    description:
      "Get an ATS compatibility score and improve your chances of passing screening systems.",
  },
  {
    icon: <FaRobot size={30} />,
    title: "AI Suggestions",
    description:
      "Receive intelligent recommendations to strengthen your resume.",
  },
  {
    icon: <FaBriefcase size={30} />,
    title: "Job Matching",
    description:
      "Compare your resume against job descriptions and identify skill gaps.",
  },
  {
    icon: <FaFileAlt size={30} />,
    title: "Resume Analysis",
    description:
      "Analyze education, experience, skills, and formatting automatically.",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Powerful Features
          </h2>

          <p className="text-gray-600 mt-4">
            Everything you need to optimize your resume and stand out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-lg transition"
            >
              <div className="text-blue-600 mb-4">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Features;