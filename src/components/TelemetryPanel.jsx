import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

export default function TelemetryPanel({ sessionKey, drivers, carData }) {
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [telemetryData, setTelemetryData] = useState([]);

  useEffect(() => {
    if (drivers && drivers.length > 0 && !selectedDriver) {
      setSelectedDriver(drivers[0].driver_number);
    }
  }, [drivers]);

  useEffect(() => {
    if (carData && carData.length > 0) {
      // Process telemetry data for visualization
      const processedData = carData
        .slice(-100) // Last 100 data points
        .map((point, idx) => ({
          time: idx,
          speed: point.speed || 0,
          rpm: point.rpm || 0,
          gear: point.n_gear || 0,
          throttle: point.throttle || 0,
          brake: point.brake || 0,
          drs: point.drs || 0,
        }));
      setTelemetryData(processedData);
    }
  }, [carData]);

  const getDriverName = (driverNumber) => {
    const driver = drivers?.find(d => d.driver_number === driverNumber);
    return driver ? driver.full_name : `Driver ${driverNumber}`;
  };

  if (!drivers || drivers.length === 0) {
    return (
      <div className="bg-f1-gray rounded-lg p-8 text-center">
        <Activity className="w-16 h-16 mx-auto mb-4 text-gray-500" />
        <p className="text-gray-400 text-lg">No telemetry data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Driver Selector */}
      <div className="bg-f1-gray rounded-lg p-4">
        <label className="block text-sm font-medium mb-3 text-gray-300">
          Select Driver for Telemetry
        </label>
        <select
          value={selectedDriver || ''}
          onChange={(e) => setSelectedDriver(parseInt(e.target.value))}
          className="w-full bg-f1-dark rounded-lg px-4 py-3 text-white border border-gray-700 focus:border-f1-red focus:outline-none"
        >
          {drivers.map((driver) => (
            <option key={driver.driver_number} value={driver.driver_number}>
              #{driver.driver_number} - {driver.full_name} ({driver.team_name})
            </option>
          ))}
        </select>
      </div>

      {/* Telemetry Charts */}
      {telemetryData.length > 0 ? (
        <div className="space-y-6">
          {/* Speed Chart */}
          <div className="bg-f1-gray rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-white">Speed (km/h)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={telemetryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="time" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #444' }}
                />
                <Line
                  type="monotone"
                  dataKey="speed"
                  stroke="#E10600"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* RPM Chart */}
          <div className="bg-f1-gray rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-white">RPM</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={telemetryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="time" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #444' }}
                />
                <Line
                  type="monotone"
                  dataKey="rpm"
                  stroke="#00D2BE"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Throttle & Brake Chart */}
          <div className="bg-f1-gray rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-white">Throttle & Brake</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={telemetryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="time" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #444' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="throttle"
                  stroke="#00FF00"
                  strokeWidth={2}
                  dot={false}
                  name="Throttle %"
                />
                <Line
                  type="monotone"
                  dataKey="brake"
                  stroke="#FF0000"
                  strokeWidth={2}
                  dot={false}
                  name="Brake"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Current Values */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-f1-gray rounded-lg p-4">
              <div className="text-sm text-gray-400">Speed</div>
              <div className="text-2xl font-bold text-f1-red">
                {telemetryData[telemetryData.length - 1]?.speed || 0} km/h
              </div>
            </div>
            <div className="bg-f1-gray rounded-lg p-4">
              <div className="text-sm text-gray-400">RPM</div>
              <div className="text-2xl font-bold text-cyan-400">
                {telemetryData[telemetryData.length - 1]?.rpm || 0}
              </div>
            </div>
            <div className="bg-f1-gray rounded-lg p-4">
              <div className="text-sm text-gray-400">Gear</div>
              <div className="text-2xl font-bold text-yellow-400">
                {telemetryData[telemetryData.length - 1]?.gear || 0}
              </div>
            </div>
            <div className="bg-f1-gray rounded-lg p-4">
              <div className="text-sm text-gray-400">DRS</div>
              <div className="text-2xl font-bold text-green-400">
                {telemetryData[telemetryData.length - 1]?.drs ? 'OPEN' : 'CLOSED'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-f1-gray rounded-lg p-8 text-center">
          <p className="text-gray-400">No telemetry data available for this driver</p>
          <p className="text-sm text-gray-500 mt-2">
            Telemetry is only available during live sessions
          </p>
        </div>
      )}
    </div>
  );
}
