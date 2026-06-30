const Services = () => {
  const services = [
    {
      title: "ATS Resume Analysis",
      description:
        "Analyze resumes against ATS keywords and receive a score."
    },
    {
      title: "Skill Detection",
      description:
        "Identify technical skills present in your resume."
    },
    {
      title: "Missing Skills Report",
      description:
        "Discover skills missing from your resume."
    },
    {
      title: "Analysis History",
      description:
        "Track all previous resume analyses from your dashboard."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-6">

        <h1 className="text-4xl font-bold text-center mb-10">
          Our Services
        </h1>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow"
            >
              <h2 className="text-xl font-semibold mb-3">
                {service.title}
              </h2>

              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Services;