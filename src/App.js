import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Trade from './components/Trade';
import Fleet from './components/Fleet';
import WarStories from './components/WarStories';
import FlightLog from './components/FlightLog';
import Farming from './components/Farming';
import Discoveries from './components/Discoveries';
import { COMMANDER_PROFILE } from './data/commanderData';
import { 
  Compass, 
  TrendingUp, 
  Ship, 
  Scroll, 
  BookOpen, 
  Pickaxe, 
  Star 
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Compass, drow: "Ilhar'ss Veld" },
    { id: 'trade', label: 'Trade', icon: TrendingUp, drow: "Bregan D'aerthe" },
    { id: 'fleet', label: 'Fleet', icon: Ship, drow: "Tu'narath" },
    { id: 'war', label: 'War Stories', icon: Scroll, drow: "Jaluk'tel" },
    { id: 'log', label: 'Flight Log', icon: BookOpen, drow: "Pathfinder'ss Journal" },
    { id: 'farming', label: 'Farming', icon: Pickaxe, drow: "Gatherer'ss Run" },
    { id: 'discoveries', label: 'Discoveries', icon: Star, drow: "Ilhar'ss Ssussun" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'trade': return <Trade />;
      case 'fleet': return <Fleet />;
      case 'war': return <WarStories />;
      case 'log': return <FlightLog />;
      case 'farming': return <Farming />;
      case 'discoveries': return <Discoveries />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="drow-subtitle">N'vaelar Ssussun</span>
            THE RANGER'S LEGACY
            <span className="version">v8.0 "Shadow's Dawn"</span>
          </h1>
          <div className="commander-info">
            <span className="cmdr-name">CMDR {COMMANDER_PROFILE.name}</span>
            <span className="cmdr-rank">{COMMANDER_PROFILE.ranks.exploration}</span>
          </div>
        </div>
      </header>

      <nav className="app-nav">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={18} />
              <span className="tab-label">{tab.label}</span>
              <span className="tab-drow">{tab.drow}</span>
            </button>
          );
        })}
      </nav>

      <main className="app-main">
        {renderContent()}
      </main>

      <footer className="app-footer">
        <p>N'vaelar ssussun, ilhar. (In darkness, we shine, commander.)</p>
        <p>For CMDR Drizz't Do'Urdenn | Elite IV | 2,332 First Discoveries</p>
      </footer>
    </div>
  );
}

export default App;