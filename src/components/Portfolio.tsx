import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Asset {
  symbol: string;
  name: string;
  balance: number;
  value: number;
  change24h: number;
  allocation: number;
}

export default function Portfolio() {
  const assets: Asset[] = [
    { symbol: 'ETH', name: 'Ethereum', balance: 3.45, value: 6890.00, change24h: 5.2, allocation: 55.3 },
    { symbol: 'USDC', name: 'USD Coin', balance: 2500, value: 2500.00, change24h: 0.1, allocation: 20.1 },
    { symbol: 'WBTC', name: 'Wrapped Bitcoin', balance: 0.08, value: 3060.00, change24h: 3.8, allocation: 24.6 },
  ];

  const chartData = [
    { date: 'Jan 1', value: 10000 },
    { date: 'Jan 8', value: 10500 },
    { date: 'Jan 15', value: 10200 },
    { date: 'Jan 22', value: 11000 },
    { date: 'Jan 29', value: 11500 },
    { date: 'Feb 5', value: 11800 },
    { date: 'Feb 12', value: 12450 },
  ];

  const totalValue = assets.reduce((sum, asset) => sum + asset.value, 0);
  const totalChange = ((totalValue - 10000) / 10000) * 100;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Portfolio</h1>
        <p className="text-text-secondary">Track your assets and performance</p>
      </div>

      {/* Total Value Card */}
      <div className="glow-card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-text-secondary mb-2">Total Portfolio Value</p>
            <p className="text-4xl sm:text-5xl font-bold">${totalValue.toLocaleString()}</p>
          </div>
          <div className="flex items-center space-x-2">
            {totalChange >= 0 ? (
              <TrendingUp className="w-6 h-6 text-success" />
            ) : (
              <TrendingDown className="w-6 h-6 text-error" />
            )}
            <span className={`text-2xl font-semibold ${totalChange >= 0 ? 'text-success' : 'text-error'}`}>
              {totalChange >= 0 ? '+' : ''}{totalChange.toFixed(2)}%
            </span>
          </div>
        </div>

        {/* Chart */}
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="date" 
                stroke="#9CA3AF"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#9CA3AF"
                style={{ fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F3F4F6'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="hsl(142, 76%, 50%)" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="card">
          <div className="flex items-center space-x-3 mb-2">
            <DollarSign className="w-5 h-5 text-success" />
            <p className="text-text-secondary">24h Change</p>
          </div>
          <p className="text-2xl font-bold text-success">+$450.00</p>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3 mb-2">
            <Activity className="w-5 h-5 text-primary" />
            <p className="text-text-secondary">Total Trades</p>
          </div>
          <p className="text-2xl font-bold">293</p>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3 mb-2">
            <TrendingUp className="w-5 h-5 text-warning" />
            <p className="text-text-secondary">Win Rate</p>
          </div>
          <p className="text-2xl font-bold">68.5%</p>
        </div>
      </div>

      {/* Assets List */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Assets</h2>
        <div className="space-y-3">
          {assets.map((asset) => (
            <div key={asset.symbol} className="glow-card">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center space-x-4 flex-1 min-w-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold flex-shrink-0">
                    {asset.symbol.slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg">{asset.symbol}</h3>
                    <p className="text-text-secondary text-sm truncate">{asset.name}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                  <div>
                    <p className="text-text-secondary text-xs mb-1">Balance</p>
                    <p className="font-semibold">{asset.balance.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-text-secondary text-xs mb-1">Value</p>
                    <p className="font-semibold">${asset.value.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-text-secondary text-xs mb-1">24h Change</p>
                    <p className={`font-semibold ${asset.change24h >= 0 ? 'text-success' : 'text-error'}`}>
                      {asset.change24h >= 0 ? '+' : ''}{asset.change24h}%
                    </p>
                  </div>
                  <div>
                    <p className="text-text-secondary text-xs mb-1">Allocation</p>
                    <p className="font-semibold">{asset.allocation}%</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Recent Transactions</h2>
        <div className="space-y-3">
          {[
            { type: 'Buy', asset: 'ETH', amount: '0.5', value: '$1,000', time: '2 hours ago', status: 'completed' },
            { type: 'Sell', asset: 'WBTC', amount: '0.02', value: '$765', time: '5 hours ago', status: 'completed' },
            { type: 'Buy', asset: 'USDC', amount: '500', value: '$500', time: '1 day ago', status: 'completed' },
            { type: 'Reward', asset: 'ETH', amount: '0.05', value: '$100', time: '2 days ago', status: 'completed' },
          ].map((tx, index) => (
            <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors">
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  tx.type === 'Buy' ? 'bg-success/20 text-success' : 
                  tx.type === 'Sell' ? 'bg-error/20 text-error' : 
                  'bg-primary/20 text-primary'
                }`}>
                  {tx.type === 'Buy' ? '↓' : tx.type === 'Sell' ? '↑' : '★'}
                </div>
                <div>
                  <p className="font-semibold">{tx.type} {tx.asset}</p>
                  <p className="text-text-secondary text-sm">{tx.amount} {tx.asset}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">{tx.value}</p>
                <p className="text-text-secondary text-sm">{tx.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}