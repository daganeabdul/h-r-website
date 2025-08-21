import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  // Hide navbar on login page
  if (location.pathname === "/") {
    return null;
  }

  const links = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/orders", label: "Orders" },
    { to: "/menu", label: "Menu" },
    { to: "/payments", label: "Payments" },
  ];

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* Logo / Brand */}
        <div className="text-xl font-bold">
          <Link to="/dashboard">🍔 Restaurant POS</Link>
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-6">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`transition ${
                location.pathname === link.to
                  ? "text-yellow-300 font-semibold border-b-2 border-yellow-300"
                  : "hover:text-gray-200"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Logout */}
        <div>
          <button
            onClick={() => {
              // Later: Replace with auth logout logic
              window.location.href = "/";
            }}
            className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
