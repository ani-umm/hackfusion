import { Link } from "react-router-dom";


const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-gray-800">
          Hackfusion
        </h1>

        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="px-5 py-2 text-gray-700 font-medium hover:text-blue-600"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Landing Page Content */}
      <main className="flex items-center justify-center min-h-[80vh]">
        <h1 className="text-4xl font-bold text-gray-800">
          Welcome to Grievance System
        </h1>
      </main>
    </div>
  );
};

export default LandingPage;