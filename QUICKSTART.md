# Quick Start Guide

## First Time Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   - Navigate to `http://localhost:3000`

## What You'll See

The dashboard opens with:
- The most recent F1 session selected
- Driver positions tab active
- Data automatically loaded

## Using the Dashboard

### Navigation
- **Session Selector** - Choose any past session from the dropdown
- **Tabs** - Switch between Positions, Lap Times, Telemetry, and Weather
- **Live Toggle** - Enable auto-refresh for live data updates
- **Refresh Button** - Manually refresh current session data

### Understanding the Data

#### Positions Tab
- **Gold badge** - P1 (Leader)
- **Silver badge** - P2
- **Bronze badge** - P3
- **Green badge** - P4-P10 (Points positions)
- **Gray badge** - P11+

#### Lap Times Tab
- Shows fastest lap in purple gradient
- Bar chart compares top 10 fastest laps
- Delta shows gap to fastest lap

#### Telemetry Tab
- Select a driver from dropdown
- View real-time speed, RPM, throttle, brake
- Only available for sessions with telemetry data

#### Weather Tab
- Track conditions (wet/dry)
- Temperature, humidity, wind
- Updated every minute during sessions

## Tips

1. **Finding Live Sessions**
   - Look for recently started sessions
   - Enable "Live" toggle for auto-updates

2. **Best Data Quality**
   - Race sessions have most complete data
   - Practice/Qualifying have good telemetry
   - Older sessions may have limited data

3. **Performance**
   - Disable auto-refresh if not watching live
   - Close other tabs for better performance

## Troubleshooting

**No data showing?**
- Check if the selected session has ended
- Try a different session (races usually have most data)
- Click the refresh button

**Slow loading?**
- API might be under load
- Try a more recent session
- Wait a few seconds and refresh

**Missing telemetry?**
- Not all sessions have telemetry data
- Try selecting a race or qualifying session

## API Rate Limits

The OpenF1 API is free and has no rate limits, but please:
- Don't spam refresh
- Use auto-refresh responsibly (10 seconds is good)
- Be respectful of the free service

## Need Help?

- Check the README.md for detailed info
- Visit https://openf1.org for API docs
- Open an issue on GitHub if you find bugs

Happy racing! 🏎️💨
