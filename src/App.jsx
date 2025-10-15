import React, { useState, useEffect } from 'react';
import { Trophy, Radio, RefreshCw, Clock, Calendar, Flag, Wrench, CircleDot, MapPin, Layers } from 'lucide-react';
import { openF1API } from './services/openF1API';
import PositionsPanel from './components/PositionsPanel';
import TelemetryPanel from './components/TelemetryPanel';
import LapTimesPanel from './components/LapTimesPanel';
import WeatherPanel from './components/WeatherPanel';
import RaceControlPanel from './components/RaceControlPanel';
import PitStopsPanel from './components/PitStopsPanel';
import TireStrategyPanel from './components/TireStrategyPanel';
import LiveStrategyPanel from './components/LiveStrategyPanel';

function App() {
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [activeTab, setActiveTab] = useState('positions');
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(null);

  // All data states
  const [sessionData, setSessionData] = useState({
    drivers: [],
    positions: [],
    intervals: [],
    laps: [],
    carData: [],
    weather: null,
    pitStops: [],
    stints: [],
    raceControl: [],
    teamRadio: []
  });

  // Fetch sessions on mount
  useEffect(() => {
    const loadSessions = async () => {
      try {
        const data = await openF1API.getSessions({ year: 2024 });
        const sorted = data.sort((a, b) => 
          new Date(b.date_start) - new Date(a.date_start)
        ).slice(0, 30);
        
        setSessions(sorted);
        if (sorted.length > 0) {
          setSelectedSession(sorted[0]);
        }
      } catch (error) {
        console.error('Error loading sessions:', error);
      }
    };
    loadSessions();
  }, []);

  useEffect(() => {
    if (selectedSession) {
      fetchAllData();
    }
  }, [selectedSession]);

  useEffect(() => {
    if (autoRefresh && selectedSession) {
      const interval = setInterval(() => {
        fetchAllData();
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, selectedSession]);

  const fetchAllData = async () => {
    if (!selectedSession) return;
    try {
      setLoading(true);
      const data = await openF1API.getAllSessionData(selectedSession.session_key);
      setSessionData(data);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Error fetching session data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatSessionDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const tabs = [
    { id: 'positions', label: 'Positions', icon: Trophy },
    { id: 'livestrategy', label: 'Live Strategy', icon: CircleDot },
    { id: 'laps', label: 'Lap Times', icon: Clock },
    { id: 'telemetry', label: 'Telemetry', icon: Radio },
    { id: 'pitstops', label: 'Pit Stops', icon: Wrench },
    { id: 'strategy', label: 'Tire History', icon: Layers },
    { id: 'racecontrol', label: 'Race Control', icon: Flag },
    { id: 'weather', label: 'Weather', icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-f1-dark text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-f1-red to-red-800 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3 md:gap-4">
              <Trophy className="w-8 h-8 md:w-10 md:h-10 text-white" />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">F1 Live Dashboard</h1>
                <p className="text-xs md:text-sm text-red-100">Powered by OpenF1 API</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`px-3 md:px-4 py-2 rounded-lg flex items-center gap-2 transition-all text-sm md:text-base ${
                  autoRefresh ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                <Radio className="w-4 h-4" />
                <span className="font-medium">{autoRefresh ? 'Live' : 'Paused'}</span>
              </button>

              <button
                onClick={fetchAllData}
                disabled={loading}
                className="p-2 md:p-3 bg-f1-gray hover:bg-f1-gray/80 rounded-lg transition-all disabled:opacity-50"
              >
                <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
        {/* Session Info */}
        {selectedSession && (
          <div className="bg-f1-gray rounded-lg p-4 mb-4 md:mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-gray-400 mb-1">Meeting</div>
                <div className="text-base md:text-lg font-semibold text-white">
                  {selectedSession.meeting_name}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-400 mb-1">Session</div>
                <div className="text-base md:text-lg font-semibold text-white">
                  {selectedSession.session_name}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-400 mb-1">Location</div>
                <div className="text-base md:text-lg font-semibold text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {selectedSession.location}, {selectedSession.country_name}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Session Selector */}
        <div className="bg-f1-gray rounded-lg p-4 mb-4 md:mb-6">
          <label className="block text-sm font-medium mb-3 text-gray-300">
            Select Session
          </label>
          <select
            value={selectedSession?.session_key || ''}
            onChange={(e) => {
              const session = sessions.find(s => s.session_key === parseInt(e.target.value));
              setSelectedSession(session);
            }}
            className="w-full bg-f1-dark rounded-lg px-4 py-3 text-white border border-gray-700 focus:border-f1-red focus:outline-none"
          >
            {sessions.map((session) => (
              <option key={session.session_key} value={session.session_key}>
                {session.meeting_name} - {session.session_name} ({formatSessionDate(session.date_start)})
              </option>
            ))}
          </select>
        </div>

        {lastUpdate && (
          <div className="mb-4 flex items-center gap-2 text-sm text-gray-400">
            <Clock className="w-4 h-4" />
            Last updated: {lastUpdate.toLocaleTimeString()}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-4 md:mb-6 overflow-x-auto scrollbar-hide pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-lg font-medium transition-all whitespace-nowrap text-sm md:text-base ${
                  activeTab === tab.id ? 'bg-f1-red text-white shadow-lg' : 'bg-f1-gray text-gray-300 hover:bg-f1-gray/80'
                }`}
              >
                <Icon className="w-4 h-4 md:w-5 md:h-5" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        {loading && !sessionData.positions.length ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-center">
              <RefreshCw className="w-12 h-12 animate-spin text-f1-red mx-auto mb-4" />
              <p className="text-gray-400">Loading data...</p>
            </div>
          </div>
        ) : (
          <div>
            {activeTab === 'positions' && (
              <PositionsPanel positions={sessionData.positions} drivers={sessionData.drivers} intervals={sessionData.intervals} />
            )}
            {activeTab === 'laps' && (
              <LapTimesPanel laps={sessionData.laps} drivers={sessionData.drivers} />
            )}
            {activeTab === 'telemetry' && (
              <TelemetryPanel sessionKey={selectedSession?.session_key} drivers={sessionData.drivers} carData={sessionData.carData} />
            )}
            {activeTab === 'pitstops' && (
              <PitStopsPanel pitStops={sessionData.pitStops} drivers={sessionData.drivers} />
            )}
            {activeTab === 'livestrategy' && (
              <LiveStrategyPanel 
                stints={sessionData.stints} 
                drivers={sessionData.drivers}
                laps={sessionData.laps}
                positions={sessionData.positions}
              />
            )}
            {activeTab === 'strategy' && (
              <TireStrategyPanel stints={sessionData.stints} drivers={sessionData.drivers} />
            )}
            {activeTab === 'racecontrol' && (
              <RaceControlPanel raceControl={sessionData.raceControl} />
            )}
            {activeTab === 'weather' && (
              <WeatherPanel weather={sessionData.weather} />
            )}
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 md:mt-12 text-center text-xs md:text-sm text-gray-500 pb-6">
          <p>Data provided by OpenF1 API • Open source and free</p>
          <p className="mt-1">
            Updates every 10 seconds when live •{' '}
            <a href="https://openf1.org" target="_blank" rel="noopener noreferrer" className="text-f1-red hover:underline">
              Learn more
            </a>
          </p>
          <p className="mt-2 text-gray-600">🐳 Docker Ready • 🚀 Production Optimized</p>
        </div>
      </div>
    </div>
  );
}

export default App;
