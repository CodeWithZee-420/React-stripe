import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          React-Stripe
        </Link>
        <div className="flex gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-gray-700 font-medium hover:text-indigo-600 transition ${
                isActive ? "text-indigo-600 border-b-2 border-indigo-600" : ""
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/plans"
            className={({ isActive }) =>
              `text-gray-700 font-medium hover:text-indigo-600 transition ${
                isActive ? "text-indigo-600 border-b-2 border-indigo-600" : ""
              }`
            }
          >
            Plans
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
