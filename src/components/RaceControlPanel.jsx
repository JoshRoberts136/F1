import React from 'react';
import { Flag, AlertTriangle, Radio as RadioIcon, Info } from 'lucide-react';

export default function RaceControlPanel({ raceControl }) {
  if (!raceControl || raceControl.length === 0) {
    return (
      <div className="bg-f1-gray rounded-lg p-8 text-center">
        <Flag className="w-16 h-16 mx-auto mb-4 text-gray-500" />
        <p className="text-gray-400 text-lg">No race control data available</p>
      </div>
    );
  }

  const getCategoryIcon = (category) => {
    switch (category?.toLowerCase()) {
      case 'flag':
        return <Flag className="w-5 h-5" />;
      case 'safetycar':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case 'flag':
        return 'bg-yellow-500/20 border-yellow-500 text-yellow-400';
      case 'safetycar':
        return 'bg-orange-500/20 border-orange-500 text-orange-400';
      default:
        return 'bg-blue-500/20 border-blue-500 text-blue-400';
    }
  };

  const getFlagColor = (flag) => {
    switch (flag?.toUpperCase()) {
      case 'GREEN':
        return 'bg-green-600';
      case 'YELLOW':
      case 'DOUBLE YELLOW':
        return 'bg-yellow-500';
      case 'RED':
        return 'bg-red-600';
      case 'BLUE':
        return 'bg-blue-500';
      case 'BLACK AND WHITE':
        return 'bg-gradient-to-r from-black to-white';
      case 'BLACK':
        return 'bg-black';
      case 'CHEQUERED':
        return 'bg-gradient-to-r from-black via-white to-black';
      default:
        return 'bg-gray-500';
    }
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  // Sort by date, most recent first
  const sortedEvents = [...raceControl].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <RadioIcon className="w-8 h-8 text-f1-red" />
          Race Control Messages
        </h2>
        <div className="text-sm text-gray-400">
          {sortedEvents.length} total messages
        </div>
      </div>

      <div className="space-y-3 max-h-[600px] overflow-y-auto scrollbar-hide">
        {sortedEvents.map((event, idx) => (
          <div
            key={`${event.date}-${idx}`}
            className={`border-l-4 rounded-lg p-4 ${getCategoryColor(event.category)}`}
          >
            <div className="flex items-start gap-4">
              <div className="mt-1">
                {getCategoryIcon(event.category)}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wide">
                      {event.category}
                    </span>
                    {event.flag && (
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-4 rounded ${getFlagColor(event.flag)} border border-gray-600`} />
                        <span className="text-xs font-medium">{event.flag}</span>
                      </div>
                    )}
                  </div>
                  <span className="text-xs text-gray-400">
                    {formatTime(event.date)}
                  </span>
                </div>

                <p className="text-white font-medium mb-2">{event.message}</p>

                <div className="flex items-center gap-4 text-xs text-gray-400">
                  {event.driver_number && (
                    <span>Driver #{event.driver_number}</span>
                  )}
                  {event.lap_number && (
                    <span>Lap {event.lap_number}</span>
                  )}
                  {event.sector && (
                    <span>Sector {event.sector}</span>
                  )}
                  {event.scope && (
                    <span className="px-2 py-1 bg-gray-700 rounded">
                      {event.scope}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
