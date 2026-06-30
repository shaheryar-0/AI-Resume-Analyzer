import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo & Description */}
          <div>
            <h2 className="text-2xl font-bold">
              ResumeAI
            </h2>

            <p className="mt-4 text-gray-400">
              AI-powered resume analysis to help job seekers
              improve their resumes and land better opportunities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Services
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Resume Analysis</li>
              <li>ATS Scoring</li>
              <li>Job Matching</li>
              <li>AI Suggestions</li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Follow Us
            </h3>

            <div className="flex gap-4 text-2xl">
              <FaGithub className="cursor-pointer hover:text-blue-400" />
              <FaLinkedin className="cursor-pointer hover:text-blue-400" />
              <FaTwitter className="cursor-pointer hover:text-blue-400" />
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
          © 2026 ResumeAI. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;