import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // 🔥 Sync user from localStorage properly
  useEffect(() => {
    const updateUser = () => {
      const storedUser = localStorage.getItem("user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };

    updateUser();

    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");

    // 🔥 force navbar update
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/logo.png"
              alt="Logo"
              className="h-10 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 font-medium">
            <li>
              <Link to="/" className="hover:text-blue-600">
                Home
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-blue-600">
                About
              </Link>
            </li>

            <li>
              <Link to="/services" className="hover:text-blue-600">
                Services
              </Link>
            </li>

            {user && (
              <li>
                <Link to="/dashboard" className="hover:text-blue-600">
                  Dashboard
                </Link>
              </li>
            )}
          </ul>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-3">

            {user ? (
              <>
                <span className="font-medium text-gray-700">
                  Hi, {user.name}
                </span>

                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-5 py-2 border border-blue-600 rounded-lg text-blue-600 hover:bg-blue-600 hover:text-white transition"
                >
                  Sign In
                </Link>

                <Link
                  to="/register"
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Sign Up
                </Link>
              </>
            )}

          </div>

          {/* Mobile Icon */}
          <button
            className="md:hidden text-xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-4">

            <ul className="flex flex-col gap-4 font-medium">

              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>

              {user && (
                <li><Link to="/dashboard">Dashboard</Link></li>
              )}

              {user ? (
                <>
                  <li className="text-gray-700 font-medium">
                    Hi, {user.name}
                  </li>

                  <li>
                    <button
                      onClick={handleLogout}
                      className="text-red-500"
                    >
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li><Link to="/login">Sign In</Link></li>
                  <li><Link to="/register">Sign Up</Link></li>
                </>
              )}

            </ul>

          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;