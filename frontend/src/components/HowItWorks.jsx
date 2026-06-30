import {
  FaUpload,
  FaBrain,
  FaSearch,
  FaCheckCircle,
} from "react-icons/fa";

const steps = [
  {
    icon: <FaUpload size={35} />,
    title: "Upload Resume",
    description:
      "Upload your PDF or DOCX resume securely.",
  },
  {
    icon: <FaBrain size={35} />,
    title: "AI Analysis",
    description:
      "Our AI extracts skills, experience, and education.",
  },
  {
    icon: <FaSearch size={35} />,
    title: "Job Matching",
    description:
      "Compare your resume with job descriptions.",
  },
  {
    icon: <FaCheckCircle size={35} />,
    title: "Get Results",
    description:
      "Receive ATS scores, insights, and improvement tips.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            How It Works
          </h2>

          <p className="text-gray-600 mt-4">
            Analyze your resume in just a few simple steps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow text-center"
            >
              <div className="text-blue-600 flex justify-center mb-5">
                {step.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {step.title}
              </h3>

              <p className="text-gray-600">
                {step.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default HowItWorks;