import React from 'react';
import { COMMANDER_FLEET } from '../data/fleetData';
import { Ship, Anchor, Target, Shield, Zap } from 'lucide-react';

function Fleet() {
  const getShipIcon = (shipType) => {
    switch (shipType.toLowerCase()) {
      case 'mandalay': return <Target size={20} />;
      case 'panther clipper mk2': return <Zap size={20} />;
      case 'corsair': return <Target size={20} />;
      case 'type-9 heavy': return <Shield size={20} />;
      case 'caspian explorer': return <Ship size={20} />;
      default: return <Ship size={20} />;
    }
  };

  return (
    <div className="fleet">
      <div className="dashboard-header">
        <h2 className="section-title">
          <span className="drow-subtitle">Tu'narath</span>
          Commander's Fleet
        </h2>
      </div>

      <div className="fleet-intro">
        <p>All ships named after the Companions of the Hall. 10 years of loyalty.</p>
        <p className="drow-quote">Dhu'nn vel'kress - Friend-Blood</p>
      </div>

      <div className="fleet-grid">
        {COMMANDER_FLEET.map((ship, index) => (
          <div key={index} className="fleet-card">
            <div className="fleet-card-header">
              <div className="ship-icon">
                {getShipIcon(ship.ship)}
              </div>
              <h3 className="ship-name">{ship.name}</h3>
            </div>

            <div className="ship-details">
              <div className="detail-row">
                <span className="detail-label">Ship Type:</span>
                <span className="detail-value">{ship.ship}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Role:</span>
                <span className="detail-value">{ship.role}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Jump Range:</span>
                <span className="detail-value">{ship.jump_range}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Notes:</span>
                <span className="detail-value notes">{ship.notes}</span>
              </div>
            </div>

            <div className="fleet-card-footer">
              <span className="companion-badge">Companion of the Hall</span>
            </div>
          </div>
        ))}
      </div>

      <div className="fleet-carrier">
        <div className="carrier-card">
          <div className="carrier-icon">
            <Anchor size={32} />
          </div>
          <h3>Fleet Carrier: Mithril Hall</h3>
          <p>Call Sign: K8L-WKW</p>
          <p>Location: Caledo</p>
          <p className="carrier-note">Earned through Community Goal</p>
        </div>
      </div>

      <div className="drow-motto">
        <p>Bregan D'aerthe - Loyalty above all.</p>
      </div>
    </div>
  );
}

export default Fleet;