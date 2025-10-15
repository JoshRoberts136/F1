import React from 'react';
import { Cloud, CloudRain, Wind, Droplets, Gauge as GaugeIcon, Thermometer } from 'lucide-react';

export default function WeatherPanel({ weather }) {
  if (!weather) {
    return (
      <div className="bg-f1-gray rounded-lg p-8 text-center">
        <Cloud className="w-16 h-16 mx-auto mb-4 text-gray-500" />
        <p className="text-gray-400 text-lg">No weather data available</p>
      </div>
    );
  }

  const weatherCondition = weather.rainfall ? 'Wet' : 'Dry';
  const windDirectionDegrees = weather.wind_direction || 0;
  
  // Convert wind direction to compass direction
  const getWindDirection = (degrees) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  };

  return (
    <div className="space-y-6">
      {/* Track Condition Card */}
      <div className={`rounded-lg p-6 ${
        weather.rainfall 
          ? 'bg-gradient-to-r from-blue-600 to-blue-800' 
          : 'bg-gradient-to-r from-orange-600 to-red-600'
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-white/80 mb-1">Track Condition</div>
            <div className="text-4xl font-bold text-white">{weatherCondition}</div>
          </div>
          {weather.rainfall ? (
            <CloudRain className="w-16 h-16 text-white/80" />
          ) : (
            <Cloud className="w-16 h-16 text-white/80" />
          )}
        </div>
      </div>

      {/* Weather Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {/* Air Temperature */}
        <div className="bg-f1-gray rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Thermometer className="w-5 h-5 text-red-400" />
            <div className="text-sm text-gray-400">Air Temp</div>
          </div>
          <div className="text-3xl font-bold text-white">
            {weather.air_temperature?.toFixed(1) || '--'}°C
          </div>
        </div>

        {/* Track Temperature */}
        <div className="bg-f1-gray rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Thermometer className="w-5 h-5 text-orange-400" />
            <div className="text-sm text-gray-400">Track Temp</div>
          </div>
          <div className="text-3xl font-bold text-white">
            {weather.track_temperature?.toFixed(1) || '--'}°C
          </div>
        </div>

        {/* Humidity */}
        <div className="bg-f1-gray rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Droplets className="w-5 h-5 text-blue-400" />
            <div className="text-sm text-gray-400">Humidity</div>
          </div>
          <div className="text-3xl font-bold text-white">
            {weather.humidity || '--'}%
          </div>
        </div>

        {/* Wind Speed */}
        <div className="bg-f1-gray rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Wind className="w-5 h-5 text-cyan-400" />
            <div className="text-sm text-gray-400">Wind Speed</div>
          </div>
          <div className="text-3xl font-bold text-white">
            {weather.wind_speed?.toFixed(1) || '--'} m/s
          </div>
        </div>

        {/* Wind Direction */}
        <div className="bg-f1-gray rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Wind className="w-5 h-5 text-cyan-400" />
            <div className="text-sm text-gray-400">Wind Direction</div>
          </div>
          <div className="text-3xl font-bold text-white">
            {getWindDirection(windDirectionDegrees)} ({windDirectionDegrees}°)
          </div>
        </div>

        {/* Air Pressure */}
        <div className="bg-f1-gray rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <GaugeIcon className="w-5 h-5 text-purple-400" />
            <div className="text-sm text-gray-400">Pressure</div>
          </div>
          <div className="text-3xl font-bold text-white">
            {weather.pressure?.toFixed(1) || '--'} mbar
          </div>
        </div>
      </div>

      {/* Rainfall Status */}
      {weather.rainfall > 0 && (
        <div className="bg-blue-600/20 border border-blue-500 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <CloudRain className="w-6 h-6 text-blue-400" />
            <div>
              <div className="text-lg font-semibold text-white">Rainfall Detected</div>
              <div className="text-sm text-blue-300">Wet track conditions</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
