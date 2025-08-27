import Card from '../components/Card';

const Dashboard = () => {
  const stats = [
    { title: 'Total Users', value: '1,254', icon: '👥', color: 'text-blue-500 bg-blue-100' },
    { title: 'Total Bookings', value: '324', icon: '📅', color: 'text-green-500 bg-green-100' },
    { title: 'Total Services', value: '12', icon: '🎁', color: 'text-purple-500 bg-purple-100' },
    { title: 'Revenue', value: '$12,540', icon: '💰', color: 'text-yellow-500 bg-yellow-100' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>
      
      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-green-100 dark:bg-green-900 rounded-full p-2">
              <span className="text-green-600 dark:text-green-300">📅</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900 dark:text-white">New booking received</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-blue-100 dark:bg-blue-900 rounded-full p-2">
              <span className="text-blue-600 dark:text-blue-300">👤</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900 dark:text-white">New user registered</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">5 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;