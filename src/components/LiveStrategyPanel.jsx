import React, { useState, useEffect } from 'react';
import { CircleDot, Layers, TrendingUp, Clock, AlertCircle } from 'lucide-react';

const TIRE_COMPOUNDS = {
  SOFT: { color: 'bg-red-500', label: 'Soft', textColor: 'text-red-400', avgLife: 15 },
  MEDIUM: { color: 'bg-yellow-500', label: 'Medium', textColor: 'text-yellow-400', avgLife: 25 },
  HARD: { color: 'bg-gray-200', label: 'Hard', textColor: 'text-gray-300', avgLife: 35 },
  INTERMEDIATE: { color: 'bg-green-500', label: 'Inter', textColor: 'text-green-400', avgLife: 20 },
  WET: { color: 'bg-blue-500', label: 'Wet', textColor: 'text-blue-400', avgLife: 15 },
};

export default function LiveStrategyPanel({ stints, drivers, laps, positions }) {
  const [currentLap, setCurrentLap] = useState(0);
  const [strategyData, setStrategyData] = useState([]);

  useEffect(() => {
    if (laps && laps.length > 0) {
      // Find the highest lap number to determine current lap
      const maxLap = Math.max(...laps.map(l => l.lap_number || 0));
      setCurrentLap(maxLap);
    }
  }, [laps]);

  useEffect(() => {
    if (stints && drivers && positions) {
      calculateStrategy();
    }
  }, [stints, drivers, positions, currentLap]);

  const getDriverInfo = (driverNumber) => {
    return drivers?.find(d => d.driver_number === driverNumber);
  };

  const getDriverPosition = (driverNumber) => {
    const pos = positions?.find(p => p.driver_number === driverNumber);
    return pos?.position || 99;
  };

  const getTeamColor = (driverNumber) => {
    const driver = getDriverInfo(driverNumber);
    return driver?.team_colour ? `#${driver.team_colour}` : '#999';
  };

  const getTireInfo = (compound) => {
    return TIRE_COMPOUNDS[compound?.toUpperCase()] || { 
      color: 'bg-gray-500', 
      label: compound || 'Unknown',
      textColor: 'text-gray-400',
      avgLife: 20
    };
  };

  const calculateStrategy = () => {
    if (!stints || !drivers) return;

    // Group stints by driver
    const driverStints = {};
    stints.forEach(stint => {
      if (!driverStints[stint.driver_number]) {
        driverStints[stint.driver_number] = [];
      }
      driverStints[stint.driver_number].push(stint);
    });

    const strategies = [];

    Object.keys(driverStints).forEach(driverNumber => {
      const driver = getDriverInfo(parseInt(driverNumber));
      const driverStintList = driverStints[driverNumber].sort((a, b) => a.stint_number - b.stint_number);
      const currentStint = driverStintList[driverStintList.length - 1];
      
      if (!currentStint) return;

      const tireInfo = getTireInfo(currentStint.compound);
      const stintAge = currentLap - currentStint.lap_start + 1;
      const totalTireAge = (currentStint.tyre_age_at_start || 0) + stintAge;
      
      // Predict pit window
      const remainingLife = tireInfo.avgLife - totalTireAge;
      const predictedPitLap = currentLap + remainingLife;
      const pitWindowStart = Math.max(currentLap + 1, currentLap + remainingLife - 3);
      const pitWindowEnd = currentLap + remainingLife + 3;
      
      // Determine next tire compound (basic strategy)
      let nextCompound = 'MEDIUM';
      const stopCount = driverStintList.length;
      
      if (stopCount === 1) {
        // First stop - go opposite of current
        if (currentStint.compound === 'SOFT') nextCompound = 'MEDIUM';
        else if (currentStint.compound === 'MEDIUM') nextCompound = 'HARD';
        else nextCompound = 'MEDIUM';
      } else {
        // Subsequent stops - choose based on remaining laps
        const raceLaps = currentLap + 20; // Estimate total race laps
        const remainingRaceLaps = raceLaps - currentLap;
        
        if (remainingRaceLaps < 15) nextCompound = 'SOFT';
        else if (remainingRaceLaps < 30) nextCompound = 'MEDIUM';
        else nextCompound = 'HARD';
      }

      // Determine urgency
      let urgency = 'ok';
      if (remainingLife <= 0) urgency = 'critical';
      else if (remainingLife <= 3) urgency = 'high';
      else if (remainingLife <= 8) urgency = 'medium';

      strategies.push({
        driverNumber: parseInt(driverNumber),
        driver,
        position: getDriverPosition(parseInt(driverNumber)),
        currentCompound: currentStint.compound,
        currentTireAge: totalTireAge,
        stintAge,
        lapStart: currentStint.lap_start,
        predictedPitLap: Math.round(predictedPitLap),
        pitWindowStart: Math.round(pitWindowStart),
        pitWindowEnd: Math.round(pitWindowEnd),
        remainingLife,
        nextCompound,
        stopCount,
        urgency
      });
    });

    // Sort by position
    strategies.sort((a, b) => a.position - b.position);
    setStrategyData(strategies);
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'critical':
        return 'bg-red-600/30 border-red-500';
      case 'high':
        return 'bg-orange-600/30 border-orange-500';
      case 'medium':
        return 'bg-yellow-600/30 border-yellow-500';
      default:
        return 'bg-green-600/30 border-green-500';
    }
  };

  const getUrgencyIcon = (urgency) => {
    if (urgency === 'critical' || urgency === 'high') {
      return <AlertCircle className="w-5 h-5 text-red-400" />;
    }
    return <Clock className="w-5 h-5 text-green-400" />;
  };

  if (!stints || stints.length === 0) {
    return (
      <div className="bg-f1-gray rounded-lg p-8 text-center">
        <CircleDot className="w-16 h-16 mx-auto mb-4 text-gray-500" />
        <p className="text-gray-400 text-lg">No strategy data available</p>
        <p className="text-sm text-gray-500 mt-2">
          Live strategy predictions require race session data
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Current Lap Indicator */}
      <div className="bg-gradient-to-r from-f1-red to-red-800 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-red-200 mb-1">Current Race Lap</div>
            <div className="text-5xl font-bold text-white">
              {currentLap > 0 ? currentLap : '--'}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-red-200">Live Strategy</div>
            <div className="text-2xl font-bold text-white">Active</div>
          </div>
        </div>
      </div>

      {/* Tire Compound Legend */}
      <div className="bg-f1-gray rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-5 h-5 text-gray-400" />
          <span className="text-sm font-medium text-gray-300">Tire Compounds & Average Life</span>
        </div>
        <div className="flex flex-wrap gap-4">
          {Object.entries(TIRE_COMPOUNDS).map(([key, info]) => (
            <div key={key} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full ${info.color}`} />
              <span className="text-sm text-gray-300">{info.label} (~{info.avgLife} laps)</span>
            </div>
          ))}
        </div>
      </div>

      {/* Strategy Predictions */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-white flex items-center gap-3">
          <TrendingUp className="w-6 h-6 text-f1-red" />
          Predicted Pit Stops & Strategy
        </h3>

        {strategyData.map((strategy) => {
          const currentTireInfo = getTireInfo(strategy.currentCompound);
          const nextTireInfo = getTireInfo(strategy.nextCompound);
          const teamColor = getTeamColor(strategy.driverNumber);

          return (
            <div
              key={strategy.driverNumber}
              className={`rounded-lg p-4 border-l-4 ${getUrgencyColor(strategy.urgency)}`}
              style={{ borderLeftColor: teamColor }}
            >
              {/* Driver Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center font-bold">
                    P{strategy.position}
                  </div>
                  <span className="text-2xl font-bold" style={{ color: teamColor }}>
                    #{strategy.driverNumber}
                  </span>
                  {strategy.driver && (
                    <div>
                      <div className="text-lg font-semibold text-white">
                        {strategy.driver.full_name}
                      </div>
                      <div className="text-sm text-gray-400">
                        {strategy.driver.team_name} • Stop {strategy.stopCount}
                      </div>
                    </div>
                  )}
                </div>
                {getUrgencyIcon(strategy.urgency)}
              </div>

              {/* Current Tire Status */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-f1-dark rounded-lg p-3">
                  <div className="text-xs text-gray-400 mb-2">Current Tires</div>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full ${currentTireInfo.color} border-2 border-gray-600`} />
                    <div>
                      <div className={`font-semibold ${currentTireInfo.textColor}`}>
                        {currentTireInfo.label}
                      </div>
                      <div className="text-sm text-gray-400">
                        {strategy.currentTireAge} laps old
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-f1-dark rounded-lg p-3">
                  <div className="text-xs text-gray-400 mb-2">Tire Life Remaining</div>
                  <div className="flex items-center gap-3">
                    <div className="text-2xl font-bold text-white">
                      {Math.max(0, Math.round(strategy.remainingLife))}
                    </div>
                    <div className="text-sm text-gray-400">laps</div>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                    <div
                      className={`h-2 rounded-full ${
                        strategy.remainingLife <= 0 ? 'bg-red-500' :
                        strategy.remainingLife <= 3 ? 'bg-orange-500' :
                        strategy.remainingLife <= 8 ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}
                      style={{
                        width: `${Math.min(100, Math.max(0, (strategy.remainingLife / currentTireInfo.avgLife) * 100))}%`
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Pit Window Prediction */}
              <div className="bg-f1-dark rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Pit Window Opens</div>
                    <div className="text-xl font-bold text-yellow-400">
                      Lap {strategy.pitWindowStart}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Optimal Pit Lap</div>
                    <div className="text-xl font-bold text-green-400">
                      Lap {strategy.predictedPitLap}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Pit Window Closes</div>
                    <div className="text-xl font-bold text-orange-400">
                      Lap {strategy.pitWindowEnd}
                    </div>
                  </div>
                </div>

                {/* Next Tire Recommendation */}
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-400">Recommended Next Compound:</div>
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full ${nextTireInfo.color}`} />
                      <span className={`font-semibold ${nextTireInfo.textColor}`}>
                        {nextTireInfo.label}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Urgency Message */}
              {strategy.urgency === 'critical' && (
                <div className="mt-3 bg-red-600/20 border border-red-500 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-red-400">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-semibold">CRITICAL: Pit stop needed NOW!</span>
                  </div>
                </div>
              )}
              {strategy.urgency === 'high' && (
                <div className="mt-3 bg-orange-600/20 border border-orange-500 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-orange-400">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-semibold">Box this lap or next!</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Disclaimer */}
      <div className="bg-f1-gray/50 rounded-lg p-4 text-sm text-gray-400">
        <strong>Note:</strong> Predictions are based on average tire life and current stint data. 
        Actual strategy depends on race conditions, traffic, safety cars, and team decisions.
      </div>
    </div>
  );
}
