import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 p-6 bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        {/* Example cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold">Total Orders</h2>
            <p className="text-2xl font-bold text-blue-600">120</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold">Revenue</h2>
            <p className="text-2xl font-bold text-green-600">$4,500</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold">Active Users</h2>
            <p className="text-2xl font-bold text-purple-600">89</p>
          </div>
        </div>

        {/* Example table */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-2">Order ID</th>
                <th className="p-2">Customer</th>
                <th className="p-2">Amount</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2">#001</td>
                <td className="p-2">John Doe</td>
                <td className="p-2">$120</td>
                <td className="p-2 text-green-600">Completed</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">#002</td>
                <td className="p-2">Jane Smith</td>
                <td className="p-2">$75</td>
                <td className="p-2 text-yellow-600">Pending</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
