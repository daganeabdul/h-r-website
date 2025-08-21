import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="h-screen w-64 bg-gray-900 text-white flex flex-col p-4">
      <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>
      <nav className="flex flex-col space-y-4">
        <Link to="/dashboard" className="hover:bg-gray-700 p-2 rounded">
          Dashboard
        </Link>
        <Link to="/orders" className="hover:bg-gray-700 p-2 rounded">
          Orders
        </Link>
        <Link to="/menu" className="hover:bg-gray-700 p-2 rounded">
          Menu
        </Link>
        <Link to="/payments" className="hover:bg-gray-700 p-2 rounded">
          Payments
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
