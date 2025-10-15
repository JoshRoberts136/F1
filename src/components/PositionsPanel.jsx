import React from 'react';
import { Trophy, Gauge, Clock } from 'lucide-react';

export default function PositionsPanel({ positions, drivers, intervals }) {
  const getDriverInfo = (driverNumber) => {
    return drivers?.find(d => d.driver_number === driverNumber);
  };

  const getInterval = (driverNumber) => {
    const interval = intervals?.find(i => i.driver_number === driverNumber);
    return interval?.gap_to_leader || interval?.interval;
  };

  const getPositionColor = (position) => {
    if (position === 1) return 'bg-gradient-to-r from-yellow-400 to-yellow-500';
    if (position === 2) return 'bg-gradient-to-r from-gray-300 to-gray-400';
    if (position === 3) return 'bg-gradient-to-r from-orange-400 to-orange-500';
    if (position <= 10) return 'bg-gradient-to-r from-green-500 to-green-600';
    return 'bg-gradient-to-r from-gray-600 to-gray-700';
  };

  const getTeamColor = (driverNumber) => {
    const driver = getDriverInfo(driverNumber);
    return driver?.team_colour ? `#${driver.team_colour}` : '#999';
  };

  if (!positions || positions.length === 0) {
    return (
      <div className="bg-f1-gray rounded-lg p-8 text-center">
        <Gauge className="w-16 h-16 mx-auto mb-4 text-gray-500" />
        <p className="text-gray-400 text-lg">No position data available</p>
        <p className="text-gray-500 text-sm mt-2">
          Select a session with live or completed race data
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {positions.map((pos, idx) => {
        const driver = getDriverInfo(pos.driver_number);
        const interval = getInterval(pos.driver_number);
        const teamColor = getTeamColor(pos.driver_number);

        return (
          <div
            key={`${pos.driver_number}-${idx}`}
            className="bg-f1-gray rounded-lg p-4 hover:bg-f1-gray/80 transition-all duration-200 border-l-4"
            style={{ borderLeftColor: teamColor }}
          >
            <div className="flex items-center gap-4">
              {/* Position Badge */}
              <div
                className={`w-14 h-14 rounded-full ${getPositionColor(
                  pos.position
                )} flex items-center justify-center font-bold text-2xl text-black shadow-lg`}
              >
                {pos.position}
              </div>

              {/* Driver Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <span
                    className="text-3xl font-bold"
                    style={{ color: teamColor }}
                  >
                    #{pos.driver_number}
                  </span>
                  <div className="flex-1">
                    {driver ? (
                      <>
                        <div className="text-xl font-semibold text-white">
                          {driver.full_name}
                        </div>
                        <div className="text-sm text-gray-400">
                          {driver.team_name}
                        </div>
                      </>
                    ) : (
                      <div className="text-lg text-gray-400">
                        Driver #{pos.driver_number}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Interval/Gap */}
              {interval && (
                <div className="text-right">
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Clock className="w-4 h-4" />
                    <span className="text-lg font-mono font-semibold">
                      {typeof interval === 'number' 
                        ? `+${interval.toFixed(3)}s` 
                        : interval}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {pos.position === 1 ? 'Leader' : 'Gap'}
                  </div>
                </div>
              )}

              {/* Position indicator for P1-P3 */}
              {pos.position <= 3 && (
                <div>
                  <Trophy
                    className="w-8 h-8"
                    style={{
                      color:
                        pos.position === 1
                          ? '#FFD700'
                          : pos.position === 2
                          ? '#C0C0C0'
                          : '#CD7F32',
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
