import { TrendingUp, Cpu, Wallet, Activity } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: 'trading' | 'desci' | 'portfolio') => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const stats = [
    { label: 'Total Portfolio Value', value: '$12,450.00', change: '+12.5%', icon: Wallet, color: 'text-accent' },
    { label: 'Active Trading Bots', value: '3', change: '2 profitable', icon: Activity, color: 'text-primary' },
    { label: 'DeSci Contributions', value: '24.5 hrs', change: '+5.2 hrs', icon: Cpu, color: 'text-warning' },
    { label: 'Total Earnings', value: '$1,234.56', change: '+8.3%', icon: TrendingUp, color: 'text-success' },
  ];

  const quickActions = [
    {
      title: 'Deploy AI Trading Bot',
      description: 'Start automated trading with AI-powered strategies',
      action: () => onNavigate('trading'),
      color: 'from-primary to-accent',
    },
    {
      title: 'Contribute to DeSci',
      description: 'Share compute resources and earn rewards',
      action: () => onNavigate('desci'),
      color: 'from-accent to-warning',
    },
    {
      title: 'View Portfolio',
      description: 'Track your assets and performance',
      action: () => onNavigate('portfolio'),
      color: 'from-primary to-success',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-8 sm:py-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
          Welcome to Abstract AI
        </h1>
        <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto px-4">
          Your intelligent financial companion for passive income generation
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="glow-card">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg bg-gray-800 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-text-secondary text-sm">{stat.label}</p>
              <p className="text-2xl sm:text-3xl font-bold">{stat.value}</p>
              <p className="text-sm text-success">{stat.change}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={action.action}
              className="glow-card text-left group hover:scale-105 transition-transform duration-200"
            >
              <div className={`h-2 rounded-t-lg bg-gradient-to-r ${action.color} mb-4`} />
              <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                {action.title}
              </h3>
              <p className="text-text-secondary">{action.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {[
            { type: 'Trade', desc: 'Bot "Momentum Pro" executed buy order', time: '2 min ago', status: 'success' },
            { type: 'DeSci', desc: 'Contributed 2.5 hrs to Project Quantum', time: '1 hour ago', status: 'success' },
            { type: 'Reward', desc: 'Earned $45.20 from trading profits', time: '3 hours ago', status: 'success' },
            { type: 'Deploy', desc: 'New bot "Scalper AI" activated', time: '5 hours ago', status: 'info' },
          ].map((activity, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors">
              <div className={`w-2 h-2 rounded-full mt-2 ${activity.status === 'success' ? 'bg-success' : 'bg-primary'}`} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold">{activity.type}</p>
                <p className="text-text-secondary text-sm truncate">{activity.desc}</p>
              </div>
              <span className="text-text-secondary text-sm whitespace-nowrap">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}