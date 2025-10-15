import React from 'react';
import { CircleDot, Layers } from 'lucide-react';

const TIRE_COMPOUNDS = {
  SOFT: { color: 'bg-red-500', label: 'Soft', textColor: 'text-red-400' },
  MEDIUM: { color: 'bg-yellow-500', label: 'Medium', textColor: 'text-yellow-400' },
  HARD: { color: 'bg-gray-200', label: 'Hard', textColor: 'text-gray-300' },
  INTERMEDIATE: { color: 'bg-green-500', label: 'Inter', textColor: 'text-green-400' },
  WET: { color: 'bg-blue-500', label: 'Wet', textColor: 'text-blue-400' },
};

export default function TireStrategyPanel({ stints, drivers }) {
  const getDriverInfo = (driverNumber) => {
    return drivers?.find(d => d.driver_number === driverNumber);
  };

  const getTeamColor = (driverNumber) => {
    const driver = getDriverInfo(driverNumber);
    return driver?.team_colour ? `#${driver.team_colour}` : '#999';
  };

  const getTireInfo = (compound) => {
    return TIRE_COMPOUNDS[compound?.toUpperCase()] || { 
      color: 'bg-gray-500', 
      label: compound || 'Unknown',
      textColor: 'text-gray-400'
    };
  };

  if (!stints || stints.length === 0) {
    return (
      <div className="bg-f1-gray rounded-lg p-8 text-center">
        <CircleDot className="w-16 h-16 mx-auto mb-4 text-gray-500" />
        <p className="text-gray-400 text-lg">No tire strategy data available</p>
        <p className="text-sm text-gray-500 mt-2">
          Stint information is recorded during race sessions
        </p>
      </div>
    );
  }

  // Group stints by driver
  const driverStints = {};
  stints.forEach(stint => {
    if (!driverStints[stint.driver_number]) {
      driverStints[stint.driver_number] = [];
    }
    driverStints[stint.driver_number].push(stint);
  });

  // Sort each driver's stints by stint number
  Object.keys(driverStints).forEach(driverNumber => {
    driverStints[driverNumber].sort((a, b) => a.stint_number - b.stint_number);
  });

  // Sort drivers by current position or driver number
  const sortedDriverNumbers = Object.keys(driverStints).sort((a, b) => 
    parseInt(a) - parseInt(b)
  );

  return (
    <div className="space-y-6">
      {/* Tire Compound Legend */}
      <div className="bg-f1-gray rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-5 h-5 text-gray-400" />
          <span className="text-sm font-medium text-gray-300">Tire Compounds</span>
        </div>
        <div className="flex flex-wrap gap-4">
          {Object.entries(TIRE_COMPOUNDS).map(([key, info]) => (
            <div key={key} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full ${info.color}`} />
              <span className="text-sm text-gray-300">{info.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Driver Strategies */}
      <div className="space-y-4">
        {sortedDriverNumbers.map(driverNumber => {
          const driver = getDriverInfo(parseInt(driverNumber));
          const teamColor = getTeamColor(parseInt(driverNumber));
          const driverStintList = driverStints[driverNumber];

          return (
            <div
              key={driverNumber}
              className="bg-f1-gray rounded-lg p-4 border-l-4"
              style={{ borderLeftColor: teamColor }}
            >
              {/* Driver Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span
                    className="text-2xl font-bold"
                    style={{ color: teamColor }}
                  >
                    #{driverNumber}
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
                <div className="text-sm text-gray-400">
                  {driverStintList.length} stop{driverStintList.length !== 1 ? 's' : ''}
                </div>
              </div>

              {/* Stint Timeline */}
              <div className="space-y-2">
                {driverStintList.map((stint, idx) => {
                  const tireInfo = getTireInfo(stint.compound);
                  const stintLength = stint.lap_end - stint.lap_start + 1;

                  return (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-20 text-sm font-semibold text-gray-400">
                        Stint {stint.stint_number}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full ${tireInfo.color} border-2 border-gray-600`} />
                          
                          <div className="flex-1 bg-f1-dark rounded px-3 py-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <span className={`font-semibold ${tireInfo.textColor}`}>
                                  {tireInfo.label}
                                </span>
                                <span className="text-sm text-gray-400">
                                  Laps {stint.lap_start}-{stint.lap_end}
                                </span>
                                <span className="text-sm text-gray-500">
                                  ({stintLength} laps)
                                </span>
                              </div>
                              {stint.tyre_age_at_start > 0 && (
                                <span className="text-xs text-orange-400">
                                  Used +{stint.tyre_age_at_start} laps
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
