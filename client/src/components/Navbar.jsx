import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="w-full bg-blue-600 text-white p-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold">
          <Link to="/">HomeHive</Link>
        </h1>

        {/* Menu */}
        <ul className="flex gap-6">
          <li>
            <Link to="/login" className="hover:text-gray-200 transition-colors">
              Login
            </Link>
          </li>
          <li>
            <Link
              to="/register"
              className="hover:text-gray-200 transition-colors"
            >
              Register
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
