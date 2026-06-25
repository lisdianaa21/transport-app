import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          🚖 MoveRide
        </h1>

        <div className="flex gap-6">

          <Link
            to="/home"
            className="hover:text-green-200"
          >
            Home
          </Link>

          <Link
            to="/history"
            className="hover:text-green-200"
          >
            History
          </Link>

          <Link
            to="/profile"
            className="hover:text-green-200"
          >
            Profile
          </Link>

          <Link
            to="/"
            className="hover:text-green-200"
          >
            Logout
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;