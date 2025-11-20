import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
  Autocomplete,
  Slider,
  Chip,
  Stack,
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
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { styled } from '@mui/material/styles';

// Styled components
const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  height: '100%',
  display: 'flex',
  flexDirection: 'column'
}));

const FilterContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  display: 'flex',
  gap: theme.spacing(2),
  flexWrap: 'wrap'
}));

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

// Sample data - replace with actual data from your backend
const initialRULData = {
  'Vehicle 1': {
    '2024-01': 45,
    '2024-02': 40,
    '2024-03': 35,
    '2024-04': 30,
    '2024-05': 25,
    '2024-06': 20
  },
  'Vehicle 2': {
    '2024-01': 60,
    '2024-02': 55,
    '2024-03': 50,
    '2024-04': 45,
    '2024-05': 40,
    '2024-06': 35
  },
  'Vehicle 3': {
    '2024-01': 30,
    '2024-02': 25,
    '2024-03': 20,
    '2024-04': 15,
    '2024-05': 10,
    '2024-06': 5
  }
};

const months = [
  '2024-01', '2024-02', '2024-03', '2024-04', '2024-05', '2024-06'
];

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
    { date: '2024-01', value: 85 },
    { date: '2024-02', value: 83 },
    { date: '2024-03', value: 80 },
    { date: '2024-04', value: 78 },
    { date: '2024-05', value: 75 },
    { date: '2024-06', value: 72 }
  ],
  'Vehicle 2': [
    { date: '2024-01', value: 90 },
    { date: '2024-02', value: 88 },
    { date: '2024-03', value: 85 },
    { date: '2024-04', value: 83 },
    { date: '2024-05', value: 80 },
    { date: '2024-06', value: 78 }
  ],
  'Vehicle 3': [
    { date: '2024-01', value: 75 },
    { date: '2024-02', value: 72 },
    { date: '2024-03', value: 70 },
    { date: '2024-04', value: 68 },
    { date: '2024-05', value: 65 },
    { date: '2024-06', value: 62 }
  ]
};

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

const CardTitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.1rem',
  fontWeight: 600,
  marginBottom: theme.spacing(1),
  color: theme.palette.text.primary,
}));

const CardValue = styled(Typography)(({ theme }) => ({
  fontSize: '2.5rem',
  fontWeight: 700,
  marginBottom: theme.spacing(1),
}));

const CardSubtext = styled(Typography)(({ theme }) => ({
  fontSize: '0.9rem',
  color: theme.palette.text.secondary,
}));

const Dashboard = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [selectedMonth, setSelectedMonth] = useState('2024-06');
  const [selectedVehicle, setSelectedVehicle] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [rulRange, setRulRange] = useState([0, 100]);
  const [componentHealthFilter, setComponentHealthFilter] = useState('all');
  const [monthlyRULData, setMonthlyRULData] = useState(initialRULData);

  // Update RUL values every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setMonthlyRULData(prevData => {
        const newData = { ...prevData };
        Object.keys(newData).forEach(vehicle => {
          Object.keys(newData[vehicle]).forEach(month => {
            // Randomly decrease RUL by 1-3 days
            const decrease = Math.floor(Math.random() * 3) + 1;
            newData[vehicle][month] = Math.max(0, newData[vehicle][month] - decrease);
          });
        });
        return newData;
      });
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const getRULCategory = (rul) => {
    if (rul <= 7) return 'Critical';
    if (rul <= 30) return 'Preventive';
    return 'Healthy';
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Critical':
        return theme.palette.error.main;
      case 'Preventive':
        return theme.palette.warning.main;
      case 'Healthy':
        return theme.palette.success.main;
      default:
        return theme.palette.grey[500];
    }
  };

  // Prepare data for charts
  const prepareRULTrendData = () => {
    return months.map(month => {
      const data = { month };
      vehicles.forEach(vehicle => {
        data[vehicle] = monthlyRULData[vehicle][month];
      });
      return data;
    });
  };

  // Filter health data based on component health status
  const getComponentHealthStatus = (value) => {
    if (value > 85) return 'Healthy';
    if (value > 70) return 'Preventive';
    return 'Critical';
  };

  const filteredHealthData = Object.entries(healthData)
    .filter(([vehicle]) => selectedVehicle === 'all' || vehicle === selectedVehicle)
    .reduce((acc, [vehicle, data]) => {
      if (componentHealthFilter === 'all') {
        acc[vehicle] = data;
      } else {
        acc[vehicle] = Object.entries(data).reduce((componentAcc, [component, value]) => {
          if (getComponentHealthStatus(value) === componentHealthFilter) {
            componentAcc[component] = value;
          }
          return componentAcc;
        }, {});
      }
      return acc;
    }, {});

  // Prepare data for charts with component health filter
  const prepareHealthData = () => {
    // If "all" is selected, show average health data across all vehicles
    if (selectedVehicle === 'all') {
      const components = ['fuelInjectors', 'fuelPump', 'fuelFilters', 'motor', 'brakes', 'tires', 'suspension'];
      return months.map(month => {
        const data = { month };
        components.forEach(component => {
          const filteredVehicles = Object.entries(filteredHealthData)
            .filter(([_, vehicleData]) => vehicleData[component] !== undefined);
          
          if (filteredVehicles.length > 0) {
            const avgValue = filteredVehicles.reduce((sum, [_, vehicleData]) => 
              sum + (vehicleData[component] || 0), 0) / filteredVehicles.length;
            data[component] = Math.round(avgValue);
          }
        });
        return data;
      });
    }
    
    // For single vehicle, show component health over time
    return months.map(month => {
      const data = { month };
      Object.entries(filteredHealthData[selectedVehicle] || {}).forEach(([component, value]) => {
        // Simulate slight variations in health over time
        const variation = Math.random() * 5 - 2.5; // Random variation between -2.5 and 2.5
        data[component] = Math.max(0, Math.min(100, value + variation));
      });
      return data;
    });
  };

  const prepareTimeSeriesData = () => {
    // If "all" is selected, show average health trend across all vehicles
    if (selectedVehicle === 'all') {
      return months.map(month => {
        const avgValue = vehicles.reduce((sum, vehicle) => {
          const data = timeSeriesData[vehicle]?.find(d => d.date === month);
          return sum + (data?.value || 0);
        }, 0) / vehicles.length;
        return {
          date: month,
          value: Math.round(avgValue)
        };
      });
    }
    return timeSeriesData[selectedVehicle] || [];
  };

  // Filter data based on selected filters
  const filteredData = Object.entries(monthlyRULData)
    .filter(([vehicle]) => selectedVehicle === 'all' || vehicle === selectedVehicle)
    .reduce((acc, [vehicle, data]) => {
      acc[vehicle] = Object.entries(data)
        .filter(([month]) => selectedMonth === 'all' || month === selectedMonth)
        .reduce((monthAcc, [month, value]) => {
          // Apply RUL range filter
          if (value >= rulRange[0] && value <= rulRange[1]) {
            // Apply category filter
            if (categoryFilter === 'all' || getRULCategory(value) === categoryFilter) {
              monthAcc[month] = value;
            }
          }
          return monthAcc;
        }, {});
      return acc;
    }, {});

  // Calculate summary statistics
  const calculateSummary = () => {
    const allRULs = Object.values(filteredData)
      .flatMap(data => Object.values(data));

    return {
      critical: allRULs.filter(rul => getRULCategory(rul) === 'Critical').length,
      preventive: allRULs.filter(rul => getRULCategory(rul) === 'Preventive').length,
      healthy: allRULs.filter(rul => getRULCategory(rul) === 'Healthy').length
    };
  };

  const summary = calculateSummary();

  // Calculate total vehicles
  const totalVehicles = vehicles.length;

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 600 }}>
        Vehicle Health Dashboard
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={3}>
          <CriticalCard>
            <CardContent>
              <CardTitle>Critical RUL</CardTitle>
              <CardValue sx={{ color: 'error.main' }}>
                {summary.critical}
              </CardValue>
              <CardSubtext>
                {`${((summary.critical / totalVehicles) * 100).toFixed(1)}% of total vehicles`}
              </CardSubtext>
            </CardContent>
          </CriticalCard>
        </Grid>
        <Grid item xs={12} md={3}>
          <PreventiveCard>
            <CardContent>
              <CardTitle>Preventive RUL</CardTitle>
              <CardValue sx={{ color: 'warning.main' }}>
                {summary.preventive}
              </CardValue>
              <CardSubtext>
                {`${((summary.preventive / totalVehicles) * 100).toFixed(1)}% of total vehicles`}
              </CardSubtext>
            </CardContent>
          </PreventiveCard>
        </Grid>
        <Grid item xs={12} md={3}>
          <HealthyCard>
            <CardContent>
              <CardTitle>Healthy RUL</CardTitle>
              <CardValue sx={{ color: 'success.main' }}>
                {summary.healthy}
              </CardValue>
              <CardSubtext>
                {`${((summary.healthy / totalVehicles) * 100).toFixed(1)}% of total vehicles`}
              </CardSubtext>
            </CardContent>
          </HealthyCard>
        </Grid>
        <Grid item xs={12} md={3}>
          <StyledCard>
            <CardContent>
              <CardTitle>Total Vehicles</CardTitle>
              <CardValue sx={{ color: 'primary.main' }}>
                {totalVehicles}
              </CardValue>
              <CardSubtext>
                Active vehicles in fleet
              </CardSubtext>
            </CardContent>
          </StyledCard>
        </Grid>
      </Grid>

      {/* Enhanced Filters */}
      <FilterContainer>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Month</InputLabel>
          <Select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            label="Month"
          >
            <MenuItem value="all">All Months</MenuItem>
            {months.map((month) => (
              <MenuItem key={month} value={month}>
                {month}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Autocomplete
          value={selectedVehicle}
          onChange={(event, newValue) => {
            setSelectedVehicle(newValue || 'all');
          }}
          options={['all', ...vehicles]}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Vehicle"
              placeholder="Search or select vehicle"
            />
          )}
          sx={{ minWidth: 200 }}
          disableClearable
          freeSolo
          selectOnFocus
          clearOnBlur
          handleHomeEndKeys
        />

        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            label="Category"
          >
            <MenuItem value="all">All Categories</MenuItem>
            <MenuItem value="Critical">Critical</MenuItem>
            <MenuItem value="Preventive">Preventive</MenuItem>
            <MenuItem value="Healthy">Healthy</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Component Health</InputLabel>
          <Select
            value={componentHealthFilter}
            onChange={(e) => setComponentHealthFilter(e.target.value)}
            label="Component Health"
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="Critical">Critical</MenuItem>
            <MenuItem value="Preventive">Preventive</MenuItem>
            <MenuItem value="Healthy">Healthy</MenuItem>
          </Select>
        </FormControl>

        <Box sx={{ minWidth: 300 }}>
          <Typography gutterBottom>RUL Range (Days)</Typography>
          <Slider
            value={rulRange}
            onChange={(event, newValue) => setRulRange(newValue)}
            valueLabelDisplay="auto"
            min={0}
            max={100}
            marks={[
              { value: 0, label: '0' },
              { value: 25, label: '25' },
              { value: 50, label: '50' },
              { value: 75, label: '75' },
              { value: 100, label: '100' }
            ]}
          />
        </Box>
      </FilterContainer>

      {/* Active Filters Display */}
      <Box sx={{ mb: 3 }}>
        <Stack direction="row" spacing={1}>
          {selectedMonth !== 'all' && (
            <Chip
              label={`Month: ${selectedMonth}`}
              onDelete={() => setSelectedMonth('all')}
              color="primary"
              variant="outlined"
            />
          )}
          {selectedVehicle !== 'all' && (
            <Chip
              label={`Vehicle: ${selectedVehicle}`}
              onDelete={() => setSelectedVehicle('all')}
              color="primary"
              variant="outlined"
            />
          )}
          {categoryFilter !== 'all' && (
            <Chip
              label={`Category: ${categoryFilter}`}
              onDelete={() => setCategoryFilter('all')}
              color="primary"
              variant="outlined"
            />
          )}
          {componentHealthFilter !== 'all' && (
            <Chip
              label={`Component Health: ${componentHealthFilter}`}
              onDelete={() => setComponentHealthFilter('all')}
              color="primary"
              variant="outlined"
            />
          )}
          {(rulRange[0] > 0 || rulRange[1] < 100) && (
            <Chip
              label={`RUL Range: ${rulRange[0]}-${rulRange[1]} days`}
              onDelete={() => setRulRange([0, 100])}
              color="primary"
              variant="outlined"
            />
          )}
        </Stack>
      </Box>

      {/* Detailed Report Table */}
      <StyledPaper sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Detailed Report
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Vehicle</TableCell>
                <TableCell>Month</TableCell>
                <TableCell>RUL (Days)</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Fuel Injectors</TableCell>
                <TableCell>Fuel Pump</TableCell>
                <TableCell>Fuel Filters</TableCell>
                <TableCell>Motor</TableCell>
                <TableCell>Brakes</TableCell>
                <TableCell>Tires</TableCell>
                <TableCell>Suspension</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.entries(filteredData).map(([vehicle, data]) =>
                Object.entries(data).map(([month, rul]) => {
                  const category = getRULCategory(rul);
                  const health = filteredHealthData[vehicle] || {};
                  return (
                    <TableRow key={`${vehicle}-${month}`}>
                      <TableCell>{vehicle}</TableCell>
                      <TableCell>{month}</TableCell>
                      <TableCell>
                        <Box
                          sx={{
                            fontWeight: 'bold',
                            color: getCategoryColor(category),
                            textShadow: '0 0 2px rgba(0,0,0,0.1)'
                          }}
                        >
                          {rul} days remaining
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Box sx={{ width: '100%', mr: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={health.fuelInjectors || 0}
                              sx={{
                                height: 10,
                                borderRadius: 5,
                                bgcolor: theme.palette.grey[200],
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: (health.fuelInjectors || 0) > 85 ? 'success.main' :
                                    (health.fuelInjectors || 0) > 70 ? 'warning.main' : 'error.main'
                                }
                              }}
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            {health.fuelInjectors || 0}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Box sx={{ width: '100%', mr: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={health.fuelPump || 0}
                              sx={{
                                height: 10,
                                borderRadius: 5,
                                bgcolor: theme.palette.grey[200],
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: (health.fuelPump || 0) > 85 ? 'success.main' :
                                    (health.fuelPump || 0) > 70 ? 'warning.main' : 'error.main'
                                }
                              }}
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            {health.fuelPump || 0}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Box sx={{ width: '100%', mr: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={health.fuelFilters || 0}
                              sx={{
                                height: 10,
                                borderRadius: 5,
                                bgcolor: theme.palette.grey[200],
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: (health.fuelFilters || 0) > 85 ? 'success.main' :
                                    (health.fuelFilters || 0) > 70 ? 'warning.main' : 'error.main'
                                }
                              }}
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            {health.fuelFilters || 0}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Box sx={{ width: '100%', mr: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={health.motor || 0}
                              sx={{
                                height: 10,
                                borderRadius: 5,
                                bgcolor: theme.palette.grey[200],
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: (health.motor || 0) > 80 ? 'success.main' :
                                    (health.motor || 0) > 60 ? 'warning.main' : 'error.main'
                                }
                              }}
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            {health.motor || 0}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Box sx={{ width: '100%', mr: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={health.brakes || 0}
                              sx={{
                                height: 10,
                                borderRadius: 5,
                                bgcolor: theme.palette.grey[200],
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: (health.brakes || 0) > 80 ? 'success.main' :
                                    (health.brakes || 0) > 60 ? 'warning.main' : 'error.main'
                                }
                              }}
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            {health.brakes || 0}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Box sx={{ width: '100%', mr: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={health.tires || 0}
                              sx={{
                                height: 10,
                                borderRadius: 5,
                                bgcolor: theme.palette.grey[200],
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: (health.tires || 0) > 80 ? 'success.main' :
                                    (health.tires || 0) > 60 ? 'warning.main' : 'error.main'
                                }
                              }}
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            {health.tires || 0}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Box sx={{ width: '100%', mr: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={health.suspension || 0}
                              sx={{
                                height: 10,
                                borderRadius: 5,
                                bgcolor: theme.palette.grey[200],
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: (health.suspension || 0) > 80 ? 'success.main' :
                                    (health.suspension || 0) > 60 ? 'warning.main' : 'error.main'
                                }
                              }}
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            {health.suspension || 0}%
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </StyledPaper>

      {/* Charts Grid */}
      <Grid container spacing={3}>
        {/* RUL Trend Analysis */}
        <Grid item xs={12} md={8}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>
              RUL Trend Analysis
            </Typography>
            <Box sx={{ flexGrow: 1, minHeight: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={prepareRULTrendData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  {vehicles.map((vehicle, index) => (
                    <Line
                      key={vehicle}
                      type="monotone"
                      dataKey={vehicle}
                      stroke={COLORS[index % COLORS.length]}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </StyledPaper>
        </Grid>

        {/* Component Health Analysis */}
        <Grid item xs={12} md={4}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>
              Component Health Analysis
            </Typography>
            <Box sx={{ flexGrow: 1, minHeight: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={prepareHealthData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  {['fuelInjectors', 'fuelPump', 'fuelFilters', 'motor', 'brakes', 'tires', 'suspension'].map((component, index) => (
                    <Line
                      key={component}
                      type="monotone"
                      dataKey={component}
                      stroke={COLORS[index % COLORS.length]}
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </StyledPaper>
        </Grid>

        {/* Time Series Plot */}
        <Grid item xs={12}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>
              Health Trend Over Time
            </Typography>
            <Box sx={{ flexGrow: 1, minHeight: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={prepareTimeSeriesData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke={theme.palette.primary.main}
                    name="Health Score"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </StyledPaper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard; 