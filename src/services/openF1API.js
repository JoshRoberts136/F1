const BASE_URL = 'https://api.openf1.org/v1';

export const openF1API = {
  // Get recent sessions
  async getSessions(year = 2024, limit = 20) {
    const response = await fetch(`${BASE_URL}/sessions?year=${year}`);
    const data = await response.json();
    return data
      .sort((a, b) => new Date(b.date_start) - new Date(a.date_start))
      .slice(0, limit);
  },

  // Get positions for a session
  async getPositions(sessionKey) {
    const response = await fetch(`${BASE_URL}/position?session_key=${sessionKey}`);
    const data = await response.json();
    
    // Get latest position for each driver
    const latestPositions = {};
    data.forEach(pos => {
      const key = pos.driver_number;
      if (!latestPositions[key] || new Date(pos.date) > new Date(latestPositions[key].date)) {
        latestPositions[key] = pos;
      }
    });

    return Object.values(latestPositions)
      .sort((a, b) => a.position - b.position);
  },

  // Get drivers in a session
  async getDrivers(sessionKey) {
    const response = await fetch(`${BASE_URL}/drivers?session_key=${sessionKey}`);
    return await response.json();
  },

  // Get lap times
  async getLaps(sessionKey, driverNumber = null) {
    let url = `${BASE_URL}/laps?session_key=${sessionKey}`;
    if (driverNumber) {
      url += `&driver_number=${driverNumber}`;
    }
    const response = await fetch(url);
    return await response.json();
  },

  // Get car telemetry data
  async getCarData(sessionKey, driverNumber) {
    const response = await fetch(
      `${BASE_URL}/car_data?session_key=${sessionKey}&driver_number=${driverNumber}`
    );
    return await response.json();
  },

  // Get weather data
  async getWeather(sessionKey) {
    const response = await fetch(`${BASE_URL}/weather?session_key=${sessionKey}`);
    const data = await response.json();
    return data[data.length - 1]; // Return latest weather
  },

  // Get pit stops
  async getPitStops(sessionKey) {
    const response = await fetch(`${BASE_URL}/pit?session_key=${sessionKey}`);
    return await response.json();
  },

  // Get team radio
  async getTeamRadio(sessionKey, driverNumber = null) {
    let url = `${BASE_URL}/team_radio?session_key=${sessionKey}`;
    if (driverNumber) {
      url += `&driver_number=${driverNumber}`;
    }
    const response = await fetch(url);
    return await response.json();
  },

  // Get intervals between drivers
  async getIntervals(sessionKey) {
    const response = await fetch(`${BASE_URL}/intervals?session_key=${sessionKey}`);
    return await response.json();
  },
};
