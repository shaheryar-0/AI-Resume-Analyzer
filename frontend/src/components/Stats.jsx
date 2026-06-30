const stats = [
  {
    number: "50K+",
    title: "Resumes Analyzed",
  },
  {
    number: "95%",
    title: "ATS Accuracy",
  },
  {
    number: "10K+",
    title: "Job Matches",
  },
  {
    number: "24/7",
    title: "AI Support",
  },
];

const Stats = () => {
  return (
    <section className="py-20 bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="transform transition duration-300 hover:scale-110"
            >
              <h2 className="text-4xl md:text-5xl font-bold">
                {stat.number}
              </h2>

              <p className="mt-3 text-lg">
                {stat.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;