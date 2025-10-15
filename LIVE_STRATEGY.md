# 🎯 LIVE STRATEGY FEATURE

## ✨ NEW: Predictive Pit Stop Strategy!

Your F1 Dashboard now includes **LIVE STRATEGY PREDICTIONS**!

---

## 🚀 What It Does

### Real-Time Predictions

For each driver during a race, the system calculates:

✅ **Current tire age** - How many laps on current tires  
✅ **Remaining tire life** - Laps left before pit stop needed  
✅ **Pit window** - When they should pit (start/optimal/end laps)  
✅ **Next tire compound** - Recommended tires for next stint  
✅ **Urgency level** - Critical/High/Medium/OK status  

---

## 📊 How It Works

### 1. Data Collection
- Current stint information (compound, lap start)
- Tire age at start of stint
- Current race lap
- Historical pit stop patterns

### 2. Calculations

```
Current Tire Age = (Current Lap - Stint Start) + Initial Tire Age
Remaining Life = Average Compound Life - Current Tire Age
Optimal Pit Lap = Current Lap + Remaining Life
Pit Window = ±3 laps from optimal
```

### 3. Compound Recommendations

**First Stop Strategy:**
- On SOFT → Go to MEDIUM or HARD
- On MEDIUM → Go to HARD
- On HARD → Go to MEDIUM

**Later Stops:**
- <15 laps remaining → SOFT (sprint to finish)
- 15-30 laps → MEDIUM (balanced)
- 30+ laps → HARD (long stint)

### 4. Urgency Levels

| Status | Remaining Life | Action |
|--------|---------------|---------|
| 🟢 OK | 8+ laps | Continue current stint |
| 🟡 Medium | 4-8 laps | Prepare for pit stop |
| 🟠 High | 1-3 laps | Box this lap or next |
| 🔴 Critical | 0 or less | PIT NOW! |

---

## 🎨 Visual Features

### Live Indicators
- **Current race lap** - Large display at top
- **Position badges** - P1, P2, P3, etc.
- **Team colors** - Dynamic from API
- **Tire compound dots** - Color-coded (Red/Yellow/White)
- **Life remaining bars** - Visual progress indicators

### Urgency Alerts
- 🔴 **Critical** - Red border, flashing alert
- 🟠 **High** - Orange border, "Box now!" message
- 🟡 **Medium** - Yellow border
- 🟢 **OK** - Green border

### Strategy Cards
Each driver shows:
1. Current compound & age
2. Tire life remaining (laps + progress bar)
3. Pit window (open/optimal/close laps)
4. Recommended next compound
5. Stop count

---

## 💡 Example Scenario

### Lap 11 of Race

**Driver #44 (Hamilton)**
- **Position**: P3
- **Current Tires**: MEDIUM (11 laps old)
- **Remaining Life**: 14 laps
- **Pit Window**: Lap 22-28
- **Optimal Lap**: Lap 25
- **Next Compound**: HARD
- **Status**: 🟢 OK

**Driver #1 (Verstappen)**
- **Position**: P1
- **Current Tires**: SOFT (24 laps old)
- **Remaining Life**: -9 laps (overdue!)
- **Pit Window**: NOW
- **Optimal Lap**: Lap 15 (missed!)
- **Next Compound**: MEDIUM
- **Status**: 🔴 CRITICAL - PIT NOW!

---

## ⚙️ Configuration

### Average Tire Life (Adjustable)

In `LiveStrategyPanel.jsx`:

```javascript
const TIRE_COMPOUNDS = {
  SOFT: { avgLife: 15 },      // Adjust this
  MEDIUM: { avgLife: 25 },    // Adjust this
  HARD: { avgLife: 35 },      // Adjust this
  INTERMEDIATE: { avgLife: 20 },
  WET: { avgLife: 15 },
};
```

### Pit Window Size

```javascript
// Current: ±3 laps from optimal
const pitWindowStart = currentLap + remainingLife - 3;
const pitWindowEnd = currentLap + remainingLife + 3;

// Change 3 to adjust window size
```

---

## 🎯 Accuracy

### What Affects Predictions

✅ **Accurate:**
- Tire age calculations
- Current compound identification
- Stop count
- Position tracking

⚠️ **Estimates:**
- Average tire life (varies by track)
- Next compound choice (team strategy)
- Pit window (traffic dependent)

### Factors NOT Included
- Track-specific tire degradation
- Weather changes
- Safety car periods
- Driver pushing/saving tires
- Team-specific strategies
- Tire damage
- Track evolution

### Disclaimer
Predictions are **estimates** based on:
- Average tire life spans
- Current stint data
- Basic strategy logic

Actual pit stops depend on:
- Real-time track conditions
- Team strategy calls
- Race incidents
- Traffic management

---

## 🚀 How to Use

### 1. Select a Race Session
Choose an active or completed race from the dropdown

### 2. Click "Live Strategy" Tab
Second tab in the navigation

### 3. View Predictions
See all drivers sorted by position with:
- Current tire status
- Pit window predictions
- Recommended compounds

### 4. Enable Auto-Refresh
Toggle "Live" mode for real-time updates every 10 seconds

---

## 🔮 Future Enhancements

Possible improvements:

- [ ] Track-specific tire degradation models
- [ ] Machine learning predictions
- [ ] Historical strategy pattern analysis
- [ ] Weather-adjusted recommendations
- [ ] Safety car impact calculations
- [ ] Alternative strategy simulations
- [ ] Undercut/overcut opportunity detection
- [ ] Traffic-aware pit timing
- [ ] Tire compound comparison charts
- [ ] Strategy comparison vs competitors

---

## 📈 Benefits

### For Viewers
- Understand team strategies
- Predict pit stops before they happen
- See tire management in real-time
- Compare driver strategies

### For Analysis
- Historical strategy review
- Compound performance comparison
- Pit stop timing optimization
- Race strategy patterns

---

## 🏁 Summary

**The Live Strategy Panel provides:**

✅ Real-time tire age tracking  
✅ Predictive pit stop windows  
✅ Compound recommendations  
✅ Urgency alerts  
✅ Visual progress indicators  
✅ Per-driver strategy cards  
✅ Auto-refresh capability  

**Making it the most comprehensive strategy tool** in the dashboard!

🏎️💨 **Start predicting pit stops now!**

```bash
docker-compose up -d
# Navigate to Live Strategy tab
```
