# Vehicle Fleet Predictive Maintenance Dashboard

A real-time monitoring dashboard for vehicle fleet maintenance that predicts and tracks the Remaining Useful Life (RUL) of various vehicle components.

## Overview

This dashboard provides a comprehensive view of your vehicle fleet's health status, maintenance needs, and predictive analytics. It helps fleet managers make informed decisions about maintenance scheduling and resource allocation based on RUL predictions.

## Key Features

### 1. Fleet Overview Dashboard
- Total number of vehicles in the fleet
- Vehicles requiring immediate maintenance (Critical RUL)
- Vehicles in preventive maintenance status
- Vehicles in healthy condition (RUL > 30 days)
- List of all vehicles with RUL status
- Urgent maintenance alerts

### 2. Vehicle Health & Analytics
- Real-time RUL tracking for each vehicle
- Component-wise health status
- RUL categorization:
  - Critical (< 7 days)
  - Preventive (7-30 days)
  - Healthy (> 30 days)
- Advanced filtering and search capabilities:
  - By Vehicle ID
  - By RUL Category
  - By Component Condition
- Historical RUL trends
- Performance metrics and analytics

### 3. Maintenance Alerts
- Predictive maintenance notifications based on RUL
- Critical component failure warnings
- Maintenance schedule recommendations
- Cost estimation for upcoming maintenance

### 4. Reports
- Customizable RUL reports:
  - By selected month
  - By specific vehicle
  - By RUL category
  - By component condition
- Fleet-wide performance reports
- Maintenance cost analysis
- Component failure predictions
- Resource utilization metrics

## Technical Stack

- Frontend: React.js
- State Management: Redux
- UI Components: Material-UI
- Charts: Recharts
- Real-time Updates: WebSocket

## Getting Started

1. Clone the repository
```bash
git clone [repository-url]
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

## Project Structure

```
src/
├── components/         # Reusable UI components
├── pages/             # Main dashboard pages
├── services/          # API and data services
├── store/             # Redux store configuration
├── utils/             # Helper functions
└── assets/            # Static assets
```

## Contributing

Please read our contributing guidelines before submitting pull requests.

## License

This project is licensed under the MIT License - see the LICENSE file for details. 