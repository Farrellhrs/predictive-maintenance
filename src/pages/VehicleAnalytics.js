import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Autocomplete,
  TextField,
  Card,
  CardContent,
  useTheme,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import { styled } from '@mui/material/styles';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  height: '100%',
  display: 'flex',
  flexDirection: 'column'
}));

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  overflow: 'visible',
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '4px',
    borderRadius: '0 0 4px 4px',
  },
}));

const CriticalCard = styled(StyledCard)(({ theme }) => ({
  '&::after': {
    backgroundColor: theme.palette.error.main,
  },
}));

const PreventiveCard = styled(StyledCard)(({ theme }) => ({
  '&::after': {
    backgroundColor: theme.palette.warning.main,
  },
}));

const HealthyCard = styled(StyledCard)(({ theme }) => ({
  '&::after': {
    backgroundColor: theme.palette.success.main,
  },
}));

// Sample data - replace with actual data from your backend
const vehicles = ['Vehicle 1', 'Vehicle 2', 'Vehicle 3'];

const healthData = {
  'Vehicle 1': {
    fuelInjectors: 85,
    fuelPump: 90,
    fuelFilters: 75,
    motor: 88,
    brakes: 75,
    tires: 80,
    suspension: 88
  },
  'Vehicle 2': {
    fuelInjectors: 92,
    fuelPump: 88,
    fuelFilters: 85,
    motor: 85,
    brakes: 85,
    tires: 90,
    suspension: 82
  },
  'Vehicle 3': {
    fuelInjectors: 78,
    fuelPump: 82,
    fuelFilters: 70,
    motor: 80,
    brakes: 70,
    tires: 75,
    suspension: 80
  }
};

const timeSeriesData = {
  'Vehicle 1': [
    { date: '2024-03-01', fuelInjectors: 90, fuelPump: 95, fuelFilters: 85 },
    { date: '2024-03-02', fuelInjectors: 89, fuelPump: 94, fuelFilters: 84 },
    { date: '2024-03-03', fuelInjectors: 88, fuelPump: 93, fuelFilters: 83 },
    { date: '2024-03-04', fuelInjectors: 87, fuelPump: 92, fuelFilters: 82 },
    { date: '2024-03-05', fuelInjectors: 86, fuelPump: 91, fuelFilters: 81 },
    { date: '2024-03-06', fuelInjectors: 85, fuelPump: 90, fuelFilters: 80 },
    { date: '2024-03-07', fuelInjectors: 84, fuelPump: 89, fuelFilters: 79 },
    { date: '2024-03-08', fuelInjectors: 83, fuelPump: 88, fuelFilters: 78 },
    { date: '2024-03-09', fuelInjectors: 82, fuelPump: 87, fuelFilters: 77 },
    { date: '2024-03-10', fuelInjectors: 81, fuelPump: 86, fuelFilters: 76 },
    { date: '2024-03-11', fuelInjectors: 80, fuelPump: 85, fuelFilters: 75 },
    { date: '2024-03-12', fuelInjectors: 79, fuelPump: 84, fuelFilters: 74 },
    { date: '2024-03-13', fuelInjectors: 78, fuelPump: 83, fuelFilters: 73 },
    { date: '2024-03-14', fuelInjectors: 77, fuelPump: 82, fuelFilters: 72 },
    { date: '2024-03-15', fuelInjectors: 76, fuelPump: 81, fuelFilters: 71 },
    { date: '2024-03-16', fuelInjectors: 75, fuelPump: 80, fuelFilters: 70 },
    { date: '2024-03-17', fuelInjectors: 74, fuelPump: 79, fuelFilters: 69 },
    { date: '2024-03-18', fuelInjectors: 73, fuelPump: 78, fuelFilters: 68 },
    { date: '2024-03-19', fuelInjectors: 72, fuelPump: 77, fuelFilters: 67 },
    { date: '2024-03-20', fuelInjectors: 71, fuelPump: 76, fuelFilters: 66 },
    { date: '2024-03-21', fuelInjectors: 70, fuelPump: 75, fuelFilters: 65 },
    { date: '2024-03-22', fuelInjectors: 69, fuelPump: 74, fuelFilters: 64 },
    { date: '2024-03-23', fuelInjectors: 68, fuelPump: 73, fuelFilters: 63 },
    { date: '2024-03-24', fuelInjectors: 67, fuelPump: 72, fuelFilters: 62 },
    { date: '2024-03-25', fuelInjectors: 66, fuelPump: 71, fuelFilters: 61 },
    { date: '2024-03-26', fuelInjectors: 65, fuelPump: 70, fuelFilters: 60 },
    { date: '2024-03-27', fuelInjectors: 64, fuelPump: 69, fuelFilters: 59 },
    { date: '2024-03-28', fuelInjectors: 63, fuelPump: 68, fuelFilters: 58 },
    { date: '2024-03-29', fuelInjectors: 62, fuelPump: 67, fuelFilters: 57 },
    { date: '2024-03-30', fuelInjectors: 61, fuelPump: 66, fuelFilters: 56 },
    { date: '2024-03-31', fuelInjectors: 60, fuelPump: 65, fuelFilters: 55 }
  ],
  'Vehicle 2': [
    { date: '2024-03-01', fuelInjectors: 95, fuelPump: 92, fuelFilters: 90 },
    { date: '2024-03-02', fuelInjectors: 94, fuelPump: 91, fuelFilters: 89 },
    { date: '2024-03-03', fuelInjectors: 93, fuelPump: 90, fuelFilters: 88 },
    { date: '2024-03-04', fuelInjectors: 92, fuelPump: 89, fuelFilters: 87 },
    { date: '2024-03-05', fuelInjectors: 91, fuelPump: 88, fuelFilters: 86 },
    { date: '2024-03-06', fuelInjectors: 90, fuelPump: 87, fuelFilters: 85 },
    { date: '2024-03-07', fuelInjectors: 89, fuelPump: 86, fuelFilters: 84 },
    { date: '2024-03-08', fuelInjectors: 88, fuelPump: 85, fuelFilters: 83 },
    { date: '2024-03-09', fuelInjectors: 87, fuelPump: 84, fuelFilters: 82 },
    { date: '2024-03-10', fuelInjectors: 86, fuelPump: 83, fuelFilters: 81 },
    { date: '2024-03-11', fuelInjectors: 85, fuelPump: 82, fuelFilters: 80 },
    { date: '2024-03-12', fuelInjectors: 84, fuelPump: 81, fuelFilters: 79 },
    { date: '2024-03-13', fuelInjectors: 83, fuelPump: 80, fuelFilters: 78 },
    { date: '2024-03-14', fuelInjectors: 82, fuelPump: 79, fuelFilters: 77 },
    { date: '2024-03-15', fuelInjectors: 81, fuelPump: 78, fuelFilters: 76 },
    { date: '2024-03-16', fuelInjectors: 80, fuelPump: 77, fuelFilters: 75 },
    { date: '2024-03-17', fuelInjectors: 79, fuelPump: 76, fuelFilters: 74 },
    { date: '2024-03-18', fuelInjectors: 78, fuelPump: 75, fuelFilters: 73 },
    { date: '2024-03-19', fuelInjectors: 77, fuelPump: 74, fuelFilters: 72 },
    { date: '2024-03-20', fuelInjectors: 76, fuelPump: 73, fuelFilters: 71 },
    { date: '2024-03-21', fuelInjectors: 75, fuelPump: 72, fuelFilters: 70 },
    { date: '2024-03-22', fuelInjectors: 74, fuelPump: 71, fuelFilters: 69 },
    { date: '2024-03-23', fuelInjectors: 73, fuelPump: 70, fuelFilters: 68 },
    { date: '2024-03-24', fuelInjectors: 72, fuelPump: 69, fuelFilters: 67 },
    { date: '2024-03-25', fuelInjectors: 71, fuelPump: 68, fuelFilters: 66 },
    { date: '2024-03-26', fuelInjectors: 70, fuelPump: 67, fuelFilters: 65 },
    { date: '2024-03-27', fuelInjectors: 69, fuelPump: 66, fuelFilters: 64 },
    { date: '2024-03-28', fuelInjectors: 68, fuelPump: 65, fuelFilters: 63 },
    { date: '2024-03-29', fuelInjectors: 67, fuelPump: 64, fuelFilters: 62 },
    { date: '2024-03-30', fuelInjectors: 66, fuelPump: 63, fuelFilters: 61 },
    { date: '2024-03-31', fuelInjectors: 65, fuelPump: 62, fuelFilters: 60 }
  ],
  'Vehicle 3': [
    { date: '2024-03-01', fuelInjectors: 85, fuelPump: 88, fuelFilters: 80 },
    { date: '2024-03-02', fuelInjectors: 84, fuelPump: 87, fuelFilters: 79 },
    { date: '2024-03-03', fuelInjectors: 83, fuelPump: 86, fuelFilters: 78 },
    { date: '2024-03-04', fuelInjectors: 82, fuelPump: 85, fuelFilters: 77 },
    { date: '2024-03-05', fuelInjectors: 81, fuelPump: 84, fuelFilters: 76 },
    { date: '2024-03-06', fuelInjectors: 80, fuelPump: 83, fuelFilters: 75 },
    { date: '2024-03-07', fuelInjectors: 79, fuelPump: 82, fuelFilters: 74 },
    { date: '2024-03-08', fuelInjectors: 78, fuelPump: 81, fuelFilters: 73 },
    { date: '2024-03-09', fuelInjectors: 77, fuelPump: 80, fuelFilters: 72 },
    { date: '2024-03-10', fuelInjectors: 76, fuelPump: 79, fuelFilters: 71 },
    { date: '2024-03-11', fuelInjectors: 75, fuelPump: 78, fuelFilters: 70 },
    { date: '2024-03-12', fuelInjectors: 74, fuelPump: 77, fuelFilters: 69 },
    { date: '2024-03-13', fuelInjectors: 73, fuelPump: 76, fuelFilters: 68 },
    { date: '2024-03-14', fuelInjectors: 72, fuelPump: 75, fuelFilters: 67 },
    { date: '2024-03-15', fuelInjectors: 71, fuelPump: 74, fuelFilters: 66 },
    { date: '2024-03-16', fuelInjectors: 70, fuelPump: 73, fuelFilters: 65 },
    { date: '2024-03-17', fuelInjectors: 69, fuelPump: 72, fuelFilters: 64 },
    { date: '2024-03-18', fuelInjectors: 68, fuelPump: 71, fuelFilters: 63 },
    { date: '2024-03-19', fuelInjectors: 67, fuelPump: 70, fuelFilters: 62 },
    { date: '2024-03-20', fuelInjectors: 66, fuelPump: 69, fuelFilters: 61 },
    { date: '2024-03-21', fuelInjectors: 65, fuelPump: 68, fuelFilters: 60 },
    { date: '2024-03-22', fuelInjectors: 64, fuelPump: 67, fuelFilters: 59 },
    { date: '2024-03-23', fuelInjectors: 63, fuelPump: 66, fuelFilters: 58 },
    { date: '2024-03-24', fuelInjectors: 62, fuelPump: 65, fuelFilters: 57 },
    { date: '2024-03-25', fuelInjectors: 61, fuelPump: 64, fuelFilters: 56 },
    { date: '2024-03-26', fuelInjectors: 60, fuelPump: 63, fuelFilters: 55 },
    { date: '2024-03-27', fuelInjectors: 59, fuelPump: 62, fuelFilters: 54 },
    { date: '2024-03-28', fuelInjectors: 58, fuelPump: 61, fuelFilters: 53 },
    { date: '2024-03-29', fuelInjectors: 57, fuelPump: 60, fuelFilters: 52 },
    { date: '2024-03-30', fuelInjectors: 56, fuelPump: 59, fuelFilters: 51 },
    { date: '2024-03-31', fuelInjectors: 55, fuelPump: 58, fuelFilters: 50 }
  ]
};

const driverBehaviorData = {
  'Vehicle 1': {
    speedViolations: 3,
    harshBraking: 5,
    rapidAcceleration: 2,
    idlingTime: 45, // minutes
    fuelEfficiency: 85, // percentage
    averageSpeed: 65, // km/h
    tripHistory: [
      { date: '2024-03-01', distance: 120, fuelUsed: 15, violations: 1 },
      { date: '2024-03-02', distance: 150, fuelUsed: 18, violations: 2 },
      { date: '2024-03-03', distance: 90, fuelUsed: 12, violations: 0 },
    ],
    behaviorTrends: [
      { date: '2024-02-25', speedViolations: 2, harshBraking: 4, rapidAcceleration: 1 },
      { date: '2024-02-26', speedViolations: 3, harshBraking: 5, rapidAcceleration: 2 },
      { date: '2024-02-27', speedViolations: 1, harshBraking: 3, rapidAcceleration: 1 },
    ],
    driverScore: 85, // percentage
  },
  'Vehicle 2': {
    speedViolations: 1,
    harshBraking: 2,
    rapidAcceleration: 1,
    idlingTime: 30,
    fuelEfficiency: 92,
    averageSpeed: 60,
    tripHistory: [
      { date: '2024-03-01', distance: 100, fuelUsed: 12, violations: 0 },
      { date: '2024-03-02', distance: 130, fuelUsed: 15, violations: 1 },
      { date: '2024-03-03', distance: 110, fuelUsed: 13, violations: 0 },
    ],
    behaviorTrends: [
      { date: '2024-02-25', speedViolations: 1, harshBraking: 2, rapidAcceleration: 1 },
      { date: '2024-02-26', speedViolations: 0, harshBraking: 1, rapidAcceleration: 0 },
      { date: '2024-02-27', speedViolations: 1, harshBraking: 2, rapidAcceleration: 1 },
    ],
    driverScore: 92,
  },
  'Vehicle 3': {
    speedViolations: 4,
    harshBraking: 6,
    rapidAcceleration: 3,
    idlingTime: 60,
    fuelEfficiency: 78,
    averageSpeed: 70,
    tripHistory: [
      { date: '2024-03-01', distance: 140, fuelUsed: 18, violations: 2 },
      { date: '2024-03-02', distance: 160, fuelUsed: 20, violations: 3 },
      { date: '2024-03-03', distance: 130, fuelUsed: 17, violations: 1 },
    ],
    behaviorTrends: [
      { date: '2024-02-25', speedViolations: 3, harshBraking: 5, rapidAcceleration: 2 },
      { date: '2024-02-26', speedViolations: 4, harshBraking: 6, rapidAcceleration: 3 },
      { date: '2024-02-27', speedViolations: 5, harshBraking: 7, rapidAcceleration: 4 },
    ],
    driverScore: 75,
  },
};

const VehicleAnalytics = () => {
  const theme = useTheme();
  const [selectedVehicle, setSelectedVehicle] = useState('Vehicle 1');
  const vehicleData = driverBehaviorData[selectedVehicle];

  const getComponentStatus = (value) => {
    if (value > 85) return { status: 'Healthy', color: theme.palette.success.main };
    if (value > 70) return { status: 'Preventive', color: theme.palette.warning.main };
    return { status: 'Critical', color: theme.palette.error.main };
  };

  const prepareRadarData = () => {
    const data = healthData[selectedVehicle];
    return Object.entries(data).map(([component, value]) => ({
      component,
      value,
      fullMark: 100
    }));
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 600 }}>
        Vehicle Analytics
      </Typography>

      {/* Vehicle Selection */}
      <Box sx={{ mb: 4 }}>
        <Autocomplete
          value={selectedVehicle}
          onChange={(event, newValue) => {
            setSelectedVehicle(newValue);
          }}
          options={vehicles}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Select Vehicle"
              placeholder="Choose a vehicle"
            />
          )}
          sx={{ maxWidth: 300 }}
        />
      </Box>

      {/* Driver Behavior Overview Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Driver Score
              </Typography>
              <Typography variant="h4" color={vehicleData.driverScore >= 90 ? 'success.main' : vehicleData.driverScore >= 80 ? 'warning.main' : 'error.main'}>
                {vehicleData.driverScore}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Speed Violations
              </Typography>
              <Typography variant="h4" color="error">
                {vehicleData.speedViolations}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Fuel Efficiency
              </Typography>
              <Typography variant="h4" color={vehicleData.fuelEfficiency >= 90 ? 'success.main' : vehicleData.fuelEfficiency >= 80 ? 'warning.main' : 'error.main'}>
                {vehicleData.fuelEfficiency}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Idling Time
              </Typography>
              <Typography variant="h4" color={vehicleData.idlingTime <= 30 ? 'success.main' : vehicleData.idlingTime <= 45 ? 'warning.main' : 'error.main'}>
                {vehicleData.idlingTime} min
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Behavior Trends Chart */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>
              Behavior Trends
            </Typography>
            <Box sx={{ flexGrow: 1, minHeight: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={vehicleData.behaviorTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="speedViolations" stroke="#f44336" name="Speed Violations" />
                  <Line type="monotone" dataKey="harshBraking" stroke="#ff9800" name="Harsh Braking" />
                  <Line type="monotone" dataKey="rapidAcceleration" stroke="#2196f3" name="Rapid Acceleration" />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </StyledPaper>
        </Grid>

        {/* Trip History */}
        <Grid item xs={12} md={6}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>
              Recent Trip History
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Distance (km)</TableCell>
                    <TableCell>Fuel Used (L)</TableCell>
                    <TableCell>Violations</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {vehicleData.tripHistory.map((trip, index) => (
                    <TableRow key={index}>
                      <TableCell>{trip.date}</TableCell>
                      <TableCell>{trip.distance}</TableCell>
                      <TableCell>{trip.fuelUsed}</TableCell>
                      <TableCell>
                        <Chip
                          label={trip.violations}
                          color={trip.violations === 0 ? 'success' : trip.violations <= 2 ? 'warning' : 'error'}
                          size="small"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </StyledPaper>
        </Grid>
      </Grid>

      {/* Component Health Section */}
      <Typography variant="h5" gutterBottom sx={{ mt: 4, mb: 3 }}>
        Component Health Analysis
      </Typography>

      {/* Component Health Trend and Radar */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>
              Component Health Trend
            </Typography>
            <Box sx={{ flexGrow: 1, minHeight: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={timeSeriesData[selectedVehicle]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="fuelInjectors"
                    stroke={theme.palette.primary.main}
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="fuelPump"
                    stroke={theme.palette.secondary.main}
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="fuelFilters"
                    stroke={theme.palette.success.main}
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </StyledPaper>
        </Grid>

        {/* Component Health Radar */}
        <Grid item xs={12} md={4}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>
              Component Health Overview
            </Typography>
            <Box sx={{ flexGrow: 1, minHeight: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={prepareRadarData()}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="component" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar
                    name="Health"
                    dataKey="value"
                    stroke={theme.palette.primary.main}
                    fill={theme.palette.primary.main}
                    fillOpacity={0.6}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </Box>
          </StyledPaper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default VehicleAnalytics; 