import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Timer, TrendingDown, TrendingUp } from 'lucide-react';

export default function LapTimesPanel({ laps, drivers }) {
  const getDriverInfo = (driverNumber) => {
    return drivers?.find(d => d.driver_number === driverNumber);
  };

  const formatLapTime = (seconds) => {
    if (!seconds) return '--:--.---';
    const minutes = Math.floor(seconds / 60);
    const secs = (seconds % 60).toFixed(3);
    return `${minutes}:${secs.padStart(6, '0')}`;
  };

  // Get fastest lap for each driver
  const driverFastestLaps = {};
  laps?.forEach(lap => {
    if (lap.lap_duration && (!driverFastestLaps[lap.driver_number] || 
        lap.lap_duration < driverFastestLaps[lap.driver_number].lap_duration)) {
      driverFastestLaps[lap.driver_number] = lap;
    }
  });

  const fastestLapsArray = Object.values(driverFastestLaps)
    .sort((a, b) => a.lap_duration - b.lap_duration)
    .slice(0, 10);

  // Prepare data for chart
  const chartData = fastestLapsArray.map(lap => {
    const driver = getDriverInfo(lap.driver_number);
    return {
      name: driver?.name_acronym || `#${lap.driver_number}`,
      time: lap.lap_duration,
    };
  });

  const overallFastest = fastestLapsArray[0];

  if (!laps || laps.length === 0) {
    return (
      <div className="bg-f1-gray rounded-lg p-8 text-center">
        <Timer className="w-16 h-16 mx-auto mb-4 text-gray-500" />
        <p className="text-gray-400 text-lg">No lap time data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Fastest Lap Highlight */}
      {overallFastest && (
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-purple-200 mb-1">Fastest Lap</div>
              <div className="text-4xl font-bold text-white">
                {formatLapTime(overallFastest.lap_duration)}
              </div>
            </div>
            <div className="text-right">
              {getDriverInfo(overallFastest.driver_number) && (
                <>
                  <div className="text-2xl font-bold text-white">
                    {getDriverInfo(overallFastest.driver_number).full_name}
                  </div>
                  <div className="text-sm text-purple-200">
                    Lap {overallFastest.lap_number}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lap Times Chart */}
      <div className="bg-f1-gray rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4 text-white">Top 10 Fastest Laps</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis type="category" dataKey="name" stroke="#999" />
            <YAxis type="number" stroke="#999" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #444' }}
              formatter={(value) => formatLapTime(value)}
            />
            <Bar dataKey="time" fill="#E10600" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Fastest Laps List */}
      <div className="bg-f1-gray rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4 text-white">Fastest Lap Times</h3>
        <div className="space-y-3">
          {fastestLapsArray.map((lap, idx) => {
            const driver = getDriverInfo(lap.driver_number);
            const delta = lap.lap_duration - overallFastest.lap_duration;
            
            return (
              <div
                key={`${lap.driver_number}-${lap.lap_number}`}
                className="flex items-center justify-between p-3 bg-f1-dark rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    idx === 0 ? 'bg-purple-600' : 'bg-gray-700'
                  }`}>
                    {idx + 1}
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-white">
                      {driver?.full_name || `Driver #${lap.driver_number}`}
                    </div>
                    <div className="text-sm text-gray-400">
                      Lap {lap.lap_number}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-mono font-bold text-white">
                    {formatLapTime(lap.lap_duration)}
                  </div>
                  {idx > 0 && (
                    <div className="text-sm text-red-400">
                      +{delta.toFixed(3)}s
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
