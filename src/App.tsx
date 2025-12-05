import { useState } from 'react';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TradingBots from './components/TradingBots';
import DeSci from './components/DeSci';
import Portfolio from './components/Portfolio';

type View = 'dashboard' | 'trading' | 'desci' | 'portfolio';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const { isConnected } = useAccount();

  const renderView = () => {
    if (!isConnected) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <div className="text-center max-w-2xl">
            <div className="mb-8 relative">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-accent rounded-full animate-pulse-slow" />
              <div className="absolute inset-0 w-24 h-24 mx-auto bg-gradient-to-br from-primary to-accent rounded-full blur-xl opacity-50 animate-glow" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Abstract AI Financial Suite
            </h1>
            <p className="text-xl text-text-secondary mb-8">
              Automated, intelligent financial tools for passive income on Abstract Testnet
            </p>
            <div className="card max-w-md mx-auto p-8">
              <h2 className="text-2xl font-semibold mb-4">Connect Your Wallet</h2>
              <p className="text-text-secondary mb-6">
                Connect with Abstract Global Wallet to access AI trading bots, DeSci contributions, and more.
              </p>
              <div className="flex justify-center">
                <div className="text-sm text-text-secondary">
                  Click "Connect Wallet" in the header to get started
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    switch (currentView) {
      case 'trading':
        return <TradingBots />;
      case 'desci':
        return <DeSci />;
      case 'portfolio':
        return <Portfolio />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
        {renderView()}
      </main>
    </div>
  );
}

export default App;