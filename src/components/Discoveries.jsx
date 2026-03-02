import React, { useState, useMemo } from 'react';
import { DISCOVERED_SYSTEMS } from '../data/discoveries';
import { Star, Search, Filter, Download } from 'lucide-react';

function Discoveries() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');

  // Extract unique regions from systems
  const regions = useMemo(() => {
    const regionSet = new Set();
    DISCOVERED_SYSTEMS.forEach(system => {
      const parts = system.split(' ');
      if (parts.length > 1) {
        regionSet.add(parts[0]);
      } else {
        regionSet.add('Other');
      }
    });
    return ['All', ...Array.from(regionSet).sort()];
  }, []);

  // Filter systems based on search and region
  const filteredSystems = useMemo(() => {
    return DISCOVERED_SYSTEMS.filter(system => {
      const matchesSearch = system.toLowerCase().includes(searchTerm.toLowerCase());
      const parts = system.split(' ');
      const systemRegion = parts.length > 1 ? parts[0] : 'Other';
      const matchesRegion = selectedRegion === 'All' || systemRegion === selectedRegion;
      return matchesSearch && matchesRegion;
    });
  }, [searchTerm, selectedRegion]);

  const exportSystems = () => {
    const blob = new Blob([DISCOVERED_SYSTEMS.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'drizzt-discoveries.txt';
    a.click();
  };

  return (
    <div className="discoveries">
      <div className="dashboard-header">
        <h2 className="section-title">
          <span className="drow-subtitle">Ilhar'ss Ssussun</span>
          First Discoveries
        </h2>
      </div>

      <div className="discoveries-stats">
        <div className="stat-box">
          <Star size={32} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-value">{DISCOVERED_SYSTEMS.length.toLocaleString()}</span>
            <span className="stat-label">Total Discoveries</span>
          </div>
        </div>
        <div className="stat-box">
          <Filter size={32} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-value">{filteredSystems.length.toLocaleString()}</span>
            <span className="stat-label">Filtered Results</span>
          </div>
        </div>
      </div>

      <div className="discoveries-controls">
        <div className="search-wrapper">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search systems..."
            className="search-input"
          />
        </div>
        <select
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
          className="region-select"
        >
          {regions.map(region => (
            <option key={region} value={region}>{region}</option>
          ))}
        </select>
        <button className="export-btn" onClick={exportSystems}>
          <Download size={18} />
          Export All
        </button>
      </div>

      <div className="discoveries-grid">
        {filteredSystems.length === 0 ? (
          <div className="empty-state">
            <Star size={48} className="empty-icon" />
            <h3>No systems found</h3>
            <p>Try adjusting your search or filter</p>
          </div>
        ) : (
          filteredSystems.map((system, index) => {
            const parts = system.split(' ');
            const region = parts.length > 1 ? parts[0] : 'Other';
            return (
              <div key={index} className="discovery-card">
                <div className="discovery-header">
                  <Star size={16} className="discovery-icon" />
                  <span className="discovery-name">{system}</span>
                </div>
                <div className="discovery-meta">
                  <span className="discovery-region">{region}</span>
                  <span className="discovery-number">#{index + 1}</span>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="discoveries-footer">
        <p>
          <strong>Note:</strong> These are YOUR first discoveries. 
          Your name is permanently recorded in the EDSM database for each system.
        </p>
        <p className="drow-quote">Vhaeraun'ss blessing - Your mark remains.</p>
      </div>

      <div className="drow-motto">
        <p>Ilhar'ss ssussun - The Commander's Light</p>
      </div>
    </div>
  );
}

export default Discoveries;