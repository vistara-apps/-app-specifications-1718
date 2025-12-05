import { useState } from 'react';
import { Bot, Play, Pause, Settings, TrendingUp, AlertCircle } from 'lucide-react';

interface TradingBot {
  id: string;
  name: string;
  strategy: string;
  status: 'active' | 'paused' | 'stopped';
  allocation: number;
  profit: number;
  profitPercent: number;
  trades: number;
}

export default function TradingBots() {
  const [bots, setBots] = useState<TradingBot[]>([
    {
      id: '1',
      name: 'Momentum Pro',
      strategy: 'Trend Following',
      status: 'active',
      allocation: 5000,
      profit: 625.50,
      profitPercent: 12.51,
      trades: 47,
    },
    {
      id: '2',
      name: 'Scalper AI',
      strategy: 'High Frequency',
      status: 'active',
      allocation: 3000,
      profit: 180.25,
      profitPercent: 6.01,
      trades: 234,
    },
    {
      id: '3',
      name: 'DCA Master',
      strategy: 'Dollar Cost Average',
      status: 'paused',
      allocation: 2000,
      profit: 95.80,
      profitPercent: 4.79,
      trades: 12,
    },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newBotName, setNewBotName] = useState('');
  const [newBotStrategy, setNewBotStrategy] = useState('trend');
  const [newBotAllocation, setNewBotAllocation] = useState('1000');

  const toggleBotStatus = (id: string) => {
    setBots(bots.map(bot => {
      if (bot.id === id) {
        return {
          ...bot,
          status: bot.status === 'active' ? 'paused' : 'active'
        };
      }
      return bot;
    }));
  };

  const createBot = () => {
    if (!newBotName || !newBotAllocation) return;

    const newBot: TradingBot = {
      id: Date.now().toString(),
      name: newBotName,
      strategy: newBotStrategy === 'trend' ? 'Trend Following' : newBotStrategy === 'scalp' ? 'High Frequency' : 'Dollar Cost Average',
      status: 'active',
      allocation: parseFloat(newBotAllocation),
      profit: 0,
      profitPercent: 0,
      trades: 0,
    };

    setBots([...bots, newBot]);
    setShowCreateModal(false);
    setNewBotName('');
    setNewBotStrategy('trend');
    setNewBotAllocation('1000');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">AI Trading Bots</h1>
          <p className="text-text-secondary">Automated trading strategies powered by AI</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary w-full sm:w-auto"
        >
          Deploy New Bot
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="card">
          <p className="text-text-secondary mb-2">Total Allocated</p>
          <p className="text-2xl sm:text-3xl font-bold">${bots.reduce((sum, bot) => sum + bot.allocation, 0).toLocaleString()}</p>
        </div>
        <div className="card">
          <p className="text-text-secondary mb-2">Total Profit</p>
          <p className="text-2xl sm:text-3xl font-bold text-success">
            ${bots.reduce((sum, bot) => sum + bot.profit, 0).toFixed(2)}
          </p>
        </div>
        <div className="card">
          <p className="text-text-secondary mb-2">Active Bots</p>
          <p className="text-2xl sm:text-3xl font-bold">{bots.filter(b => b.status === 'active').length}/{bots.length}</p>
        </div>
      </div>

      {/* Bots List */}
      <div className="space-y-4">
        {bots.map((bot) => (
          <div key={bot.id} className="glow-card">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${bot.status === 'active' ? 'bg-primary/20 text-primary' : 'bg-gray-700 text-gray-400'}`}>
                  <Bot className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="text-xl font-semibold">{bot.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      bot.status === 'active' ? 'bg-success/20 text-success' : 'bg-gray-700 text-gray-400'
                    }`}>
                      {bot.status}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm">{bot.strategy}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6">
                <div>
                  <p className="text-text-secondary text-sm mb-1">Allocation</p>
                  <p className="font-semibold">${bot.allocation.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-text-secondary text-sm mb-1">Profit</p>
                  <p className="font-semibold text-success">${bot.profit.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-text-secondary text-sm mb-1">ROI</p>
                  <p className="font-semibold text-success">+{bot.profitPercent.toFixed(2)}%</p>
                </div>
                <div>
                  <p className="text-text-secondary text-sm mb-1">Trades</p>
                  <p className="font-semibold">{bot.trades}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleBotStatus(bot.id)}
                  className="p-2 rounded-md hover:bg-gray-700 transition-colors"
                  title={bot.status === 'active' ? 'Pause' : 'Resume'}
                >
                  {bot.status === 'active' ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )}
                </button>
                <button className="p-2 rounded-md hover:bg-gray-700 transition-colors" title="Settings">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Card */}
      <div className="card bg-primary/10 border-primary/30">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold mb-1">Gasless Trading</h3>
            <p className="text-sm text-text-secondary">
              All trading bot operations use Abstract's native account abstraction for gasless transactions. 
              Your bots can execute trades 24/7 without worrying about gas fees.
            </p>
          </div>
        </div>
      </div>

      {/* Create Bot Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="card max-w-md w-full">
            <h2 className="text-2xl font-bold mb-6">Deploy New Trading Bot</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Bot Name</label>
                <input
                  type="text"
                  value={newBotName}
                  onChange={(e) => setNewBotName(e.target.value)}
                  className="input w-full"
                  placeholder="e.g., Momentum Pro"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Strategy</label>
                <select
                  value={newBotStrategy}
                  onChange={(e) => setNewBotStrategy(e.target.value)}
                  className="input w-full"
                >
                  <option value="trend">Trend Following</option>
                  <option value="scalp">High Frequency Scalping</option>
                  <option value="dca">Dollar Cost Average</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Initial Allocation ($)</label>
                <input
                  type="number"
                  value={newBotAllocation}
                  onChange={(e) => setNewBotAllocation(e.target.value)}
                  className="input w-full"
                  placeholder="1000"
                  min="100"
                  step="100"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={createBot}
                  className="btn-primary flex-1"
                  disabled={!newBotName || !newBotAllocation}
                >
                  Deploy Bot
                </button>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}