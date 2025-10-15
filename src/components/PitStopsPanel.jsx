import React from 'react';
import { Wrench, Clock, TrendingUp } from 'lucide-react';

export default function PitStopsPanel({ pitStops, drivers }) {
  const getDriverInfo = (driverNumber) => {
    return drivers?.find(d => d.driver_number === driverNumber);
  };

  const getTeamColor = (driverNumber) => {
    const driver = getDriverInfo(driverNumber);
    return driver?.team_colour ? `#${driver.team_colour}` : '#999';
  };

  const formatDuration = (seconds) => {
    return seconds ? `${seconds.toFixed(2)}s` : '--';
  };

  if (!pitStops || pitStops.length === 0) {
    return (
      <div className="bg-f1-gray rounded-lg p-8 text-center">
        <Wrench className="w-16 h-16 mx-auto mb-4 text-gray-500" />
        <p className="text-gray-400 text-lg">No pit stop data available</p>
        <p className="text-sm text-gray-500 mt-2">
          Pit stops are recorded during race sessions
        </p>
      </div>
    );
  }

  // Sort by pit duration (fastest first)
  const sortedPitStops = [...pitStops].sort((a, b) => 
    (a.pit_duration || Infinity) - (b.pit_duration || Infinity)
  );

  const fastestPit = sortedPitStops[0];
  const averageDuration = pitStops.reduce((sum, pit) => sum + (pit.pit_duration || 0), 0) / pitStops.length;

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-6 h-6 text-purple-200" />
            <span className="text-sm text-purple-200">Fastest Stop</span>
          </div>
          <div className="text-3xl font-bold text-white">
            {formatDuration(fastestPit?.pit_duration)}
          </div>
          {fastestPit && (
            <div className="text-sm text-purple-200 mt-1">
              Driver #{fastestPit.driver_number} - Lap {fastestPit.lap_number}
            </div>
          )}
        </div>

        <div className="bg-f1-gray rounded-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-6 h-6 text-gray-400" />
            <span className="text-sm text-gray-400">Average Duration</span>
          </div>
          <div className="text-3xl font-bold text-white">
            {formatDuration(averageDuration)}
          </div>
        </div>

        <div className="bg-f1-gray rounded-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <Wrench className="w-6 h-6 text-gray-400" />
            <span className="text-sm text-gray-400">Total Stops</span>
          </div>
          <div className="text-3xl font-bold text-white">
            {pitStops.length}
          </div>
        </div>
      </div>

      {/* Pit Stops List */}
      <div className="bg-f1-gray rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4 text-white">All Pit Stops</h3>
        <div className="space-y-3 max-h-[500px] overflow-y-auto scrollbar-hide">
          {sortedPitStops.map((pit, idx) => {
            const driver = getDriverInfo(pit.driver_number);
            const teamColor = getTeamColor(pit.driver_number);
            const isFastest = idx === 0;
            const delta = pit.pit_duration - fastestPit.pit_duration;

            return (
              <div
                key={`${pit.driver_number}-${pit.lap_number}-${idx}`}
                className={`p-4 rounded-lg border-l-4 ${
                  isFastest 
                    ? 'bg-purple-600/20 border-purple-500' 
                    : 'bg-f1-dark border-gray-700'
                }`}
                style={!isFastest ? { borderLeftColor: teamColor } : {}}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${
                        isFastest ? 'bg-purple-600' : 'bg-gray-700'
                      }`}
                    >
                      {idx + 1}
                    </div>

                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className="text-xl font-bold"
                          style={{ color: teamColor }}
                        >
                          #{pit.driver_number}
                        </span>
                        {driver && (
                          <div>
                            <div className="text-lg font-semibold text-white">
                              {driver.full_name}
                            </div>
                            <div className="text-sm text-gray-400">
                              {driver.team_name}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-mono font-bold text-white">
                      {formatDuration(pit.pit_duration)}
                    </div>
                    <div className="text-sm text-gray-400">
                      Lap {pit.lap_number}
                    </div>
                    {!isFastest && delta > 0 && (
                      <div className="text-sm text-red-400">
                        +{delta.toFixed(2)}s
                      </div>
                    )}
                    {isFastest && (
                      <div className="text-sm text-purple-400 font-semibold">
                        Fastest!
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
