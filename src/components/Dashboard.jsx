import React from 'react';
import { COMMANDER_PROFILE } from '../data/commanderData';
import { COMMANDER_FLEET } from '../data/fleetData';
import { Star, Award, Ship, TrendingUp, Shield, Skull } from 'lucide-react';

function Dashboard() {
  const stats = [
    { icon: Star, label: 'Systems Visited', value: COMMANDER_PROFILE.stats.systems_visited.toLocaleString(), color: '#c0a0ff' },
    { icon: Award, label: 'First Discoveries', value: COMMANDER_PROFILE.stats.first_discoveries.toLocaleString(), color: '#8a4cde' },
    { icon: Ship, label: 'Total Jumps', value: COMMANDER_PROFILE.stats.total_jumps.toLocaleString(), color: '#a080cf' },
    { icon: TrendingUp, label: 'Hyperspace Distance', value: COMMANDER_PROFILE.stats.hyperspace_distance, color: '#6a2c8e' },
    { icon: Shield, label: 'Credits', value: COMMANDER_PROFILE.stats.credits, color: '#d0a0ff' },
    { icon: Skull, label: 'Insurance Claims', value: COMMANDER_PROFILE.stats.insurance_claims, color: '#e0a0a0' },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2 className="section-title">
          <span className="drow-subtitle">Ilhar'ss Veld</span>
          Commander Dashboard
        </h2>
      </div>

      <div className="commander-card">
        <div className="commander-avatar">
          <div className="avatar-ring"></div>
          <div className="avatar-inner">
            <span className="avatar-text">DR</span>
          </div>
        </div>
        <div className="commander-details">
          <h3 className="commander-name">{COMMANDER_PROFILE.name}</h3>
          <p className="commander-callsign">{COMMANDER_PROFILE.callsign}</p>
          <p className="commander-real">Istorvir</p>
          <div className="commander-ranks">
            {Object.entries(COMMANDER_PROFILE.ranks).map(([key, value]) => (
              <span key={key} className="rank-badge">{value}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="stat-card" style={{ borderColor: stat.color }}>
              <Icon size={24} color={stat.color} />
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value" style={{ color: stat.color }}>{stat.value}</span>
            </div>
          );
        })}
      </div>

      <div className="quick-info">
        <div className="info-panel">
          <h4>Member Since</h4>
          <p>{COMMANDER_PROFILE.member_since}</p>
        </div>
        <div className="info-panel">
          <h4>Playtime</h4>
          <p>{COMMANDER_PROFILE.playtime}</p>
        </div>
        <div className="info-panel">
          <h4>EDSM Profile</h4>
          <a href={COMMANDER_PROFILE.edsmlink} target="_blank" rel="noopener noreferrer" className="drow-link">
            View Profile
          </a>
        </div>
        <div className="info-panel">
          <h4>Inara Profile</h4>
          <a href={COMMANDER_PROFILE.inara} target="_blank" rel="noopener noreferrer" className="drow-link">
            View Profile
          </a>
        </div>
      </div>

      <div className="drow-motto">
        <p>N'vaelar ssussun, ilhar.</p>
        <p className="motto-translation">(In darkness, we shine, commander.)</p>
      </div>
    </div>
  );
}

export default Dashboard;