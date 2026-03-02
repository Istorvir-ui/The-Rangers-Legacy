import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Save, Calendar, MapPin, Coins } from 'lucide-react';

function FlightLog() {
  const [entries, setEntries] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEntry, setNewEntry] = useState({
    system: '',
    station: '',
    eventType: 'Trade',
    notes: '',
    credits: 0
  });

  useEffect(() => {
    // Load from localStorage
    const saved = localStorage.getItem('flightLogEntries');
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  const handleAddEntry = () => {
    const entry = {
      ...newEntry,
      id: Date.now(),
      timestamp: new Date().toISOString()
    };
    const updated = [entry, ...entries];
    setEntries(updated);
    localStorage.setItem('flightLogEntries', JSON.stringify(updated));
    setShowAddForm(false);
    setNewEntry({ system: '', station: '', eventType: 'Trade', notes: '', credits: 0 });
  };

  const handleDeleteEntry = (id) => {
    const updated = entries.filter(e => e.id !== id);
    setEntries(updated);
    localStorage.setItem('flightLogEntries', JSON.stringify(updated));
  };

  return (
    <div className="flight-log">
      <div className="dashboard-header">
        <h2 className="section-title">
          <span className="drow-subtitle">Pathfinder'ss Journal</span>
          Flight Log
        </h2>
      </div>

      <div className="log-controls">
        <button 
          className="add-btn" 
          onClick={() => setShowAddForm(!showAddForm)}
        >
          <Plus size={18} />
          {showAddForm ? 'Cancel' : 'Add Entry'}
        </button>
        <span className="entry-count">{entries.length} entries</span>
      </div>

      {showAddForm && (
        <div className="add-entry-form">
          <div className="form-group">
            <label>System</label>
            <input
              type="text"
              value={newEntry.system}
              onChange={(e) => setNewEntry({...newEntry, system: e.target.value})}
              placeholder="e.g., Sol"
            />
          </div>
          <div className="form-group">
            <label>Station</label>
            <input
              type="text"
              value={newEntry.station}
              onChange={(e) => setNewEntry({...newEntry, station: e.target.value})}
              placeholder="e.g., Jameson Memorial"
            />
          </div>
          <div className="form-group">
            <label>Event Type</label>
            <select
              value={newEntry.eventType}
              onChange={(e) => setNewEntry({...newEntry, eventType: e.target.value})}
            >
              <option value="Trade">Trade</option>
              <option value="Exploration">Exploration</option>
              <option value="Combat">Combat</option>
              <option value="Mining">Mining</option>
              <option value="Mission">Mission</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Credits</label>
            <input
              type="number"
              value={newEntry.credits}
              onChange={(e) => setNewEntry({...newEntry, credits: parseInt(e.target.value) || 0})}
              placeholder="0"
            />
          </div>
          <div className="form-group">
            <label>Notes</label>
            <textarea
              value={newEntry.notes}
              onChange={(e) => setNewEntry({...newEntry, notes: e.target.value})}
              placeholder="Add notes..."
              rows={3}
            />
          </div>
          <button className="save-btn" onClick={handleAddEntry}>
            <Save size={18} />
            Save Entry
          </button>
        </div>
      )}

      <div className="log-entries">
        {entries.length === 0 ? (
          <div className="empty-state">
            <BookOpen size={48} className="empty-icon" />
            <h3>No log entries yet</h3>
            <p>Add your first flight log entry to track your journeys</p>
          </div>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="log-entry-card">
              <div className="entry-header">
                <div className="entry-info">
                  <MapPin size={16} />
                  <span className="entry-system">{entry.system}</span>
                  <span className="entry-station">{entry.station}</span>
                </div>
                <div className="entry-meta">
                  <Calendar size={14} />
                  <span>{new Date(entry.timestamp).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="entry-body">
                <span className="event-type">{entry.eventType}</span>
                {entry.credits > 0 && (
                  <span className="entry-credits">
                    <Coins size={14} />
                    {entry.credits.toLocaleString()} Cr
                  </span>
                )}
              </div>
              {entry.notes && (
                <div className="entry-notes">
                  <p>{entry.notes}</p>
                </div>
              )}
              <button 
                className="delete-btn"
                onClick={() => handleDeleteEntry(entry.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      <div className="drow-motto">
        <p>Every jump tells a story.</p>
      </div>
    </div>
  );
}

export default FlightLog;