import React, { useState, useEffect } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  TextField,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Card,
  CardContent,
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Dummy data
const vehicles = [
  { id: 'V001', name: 'Truck-001' },
  { id: 'V002', name: 'Truck-002' },
  { id: 'V003', name: 'Truck-003' },
];

// Initial RUL data
const initialRULData = [
  {
    month: '2024-01',
    'Truck-001': { rul: 90, category: 'Healthy' },
    'Truck-002': { rul: 85, category: 'Healthy' },
    'Truck-003': { rul: 95, category: 'Healthy' },
  },
  {
    month: '2024-02',
    'Truck-001': { rul: 85, category: 'Healthy' },
    'Truck-002': { rul: 80, category: 'Healthy' },
    'Truck-003': { rul: 90, category: 'Healthy' },
  },
  {
    month: '2024-03',
    'Truck-001': { rul: 82, category: 'Healthy' },
    'Truck-002': { rul: 75, category: 'Preventive' },
    'Truck-003': { rul: 88, category: 'Healthy' },
  },
  {
    month: '2024-04',
    'Truck-001': { rul: 78, category: 'Healthy' },
    'Truck-002': { rul: 70, category: 'Preventive' },
    'Truck-003': { rul: 85, category: 'Healthy' },
  },
];

const months = [
  { value: '2024-01', label: 'January 2024' },
  { value: '2024-02', label: 'February 2024' },
  { value: '2024-03', label: 'March 2024' },
  { value: '2024-04', label: 'April 2024' },
];

// Function to get category color
const getCategoryColor = (category) => {
  switch (category) {
    case 'Critical':
      return '#f44336';
    case 'Preventive':
      return '#ff9800';
    case 'Healthy':
      return '#4caf50';
    default:
      return '#757575';
  }
};

const Reports = () => {
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [monthlyRULData, setMonthlyRULData] = useState(initialRULData);

  // Simulate real-time updates every 1 minute
  useEffect(() => {
    const updateRUL = () => {
      setMonthlyRULData(prevData => {
        return prevData.map(monthData => {
          const updatedMonthData = { ...monthData };
          vehicles.forEach(vehicle => {
            const currentRUL = monthData[vehicle.name].rul;
            // Randomly decrease RUL by 1-3 days
            const decrease = Math.floor(Math.random() * 3) + 1;
            const newRUL = Math.max(0, currentRUL - decrease);
            updatedMonthData[vehicle.name] = {
              rul: newRUL,
              category: newRUL <= 7 ? 'Critical' : newRUL <= 30 ? 'Preventive' : 'Healthy',
            };
          });
          return updatedMonthData;
        });
      });
    };

    // Initial update
    updateRUL();

    // Set up interval for updates
    const interval = setInterval(updateRUL, 60 * 1000); // 1 minute

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, []);

  // Filter data based on selections
  const filteredData = monthlyRULData.filter(monthData => {
    if (!selectedMonth) return true;
    return monthData.month === selectedMonth;
  });

  // Transform data for the chart
  const chartData = filteredData.map(monthData => {
    const data = { month: monthData.month };
    if (selectedVehicle === 'All') {
      vehicles.forEach(vehicle => {
        data[vehicle.name] = monthData[vehicle.name]?.rul;
      });
    } else {
      const vehicle = vehicles.find(v => v.id === selectedVehicle);
      data[vehicle.name] = monthData[vehicle.name]?.rul;
    }
    return data;
  });

  // Generate report data
  const generateReportData = () => {
    let reportData = [];
    filteredData.forEach(monthData => {
      if (selectedVehicle === 'All') {
        vehicles.forEach(vehicle => {
          const vehicleData = monthData[vehicle.name];
          if (vehicleData) {
            if (categoryFilter === 'All' || vehicleData.category === categoryFilter) {
              reportData.push({
                month: monthData.month,
                vehicleId: vehicle.id,
                vehicleName: vehicle.name,
                rul: vehicleData.rul,
                category: vehicleData.category,
              });
            }
          }
        });
      } else {
        const vehicle = vehicles.find(v => v.id === selectedVehicle);
        const vehicleData = monthData[vehicle.name];
        if (vehicleData && (categoryFilter === 'All' || vehicleData.category === categoryFilter)) {
          reportData.push({
            month: monthData.month,
            vehicleId: vehicle.id,
            vehicleName: vehicle.name,
            rul: vehicleData.rul,
            category: vehicleData.category,
          });
        }
      }
    });
    return reportData;
  };

  const reportData = generateReportData();

  // Calculate summary statistics
  const criticalVehicles = reportData.filter(item => item.category === 'Critical').length;
  const preventiveVehicles = reportData.filter(item => item.category === 'Preventive').length;
  const healthyVehicles = reportData.filter(item => item.category === 'Healthy').length;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        RUL Reports
      </Typography>

      {/* RUL Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: '#f44336', color: 'white' }}>
            <CardContent>
              <Typography variant="h6">Critical RUL</Typography>
              <Typography variant="h3">{criticalVehicles}</Typography>
              <Typography variant="body2">Vehicles with RUL &lt;= 7 days</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: '#ff9800', color: 'white' }}>
            <CardContent>
              <Typography variant="h6">Preventive RUL</Typography>
              <Typography variant="h3">{preventiveVehicles}</Typography>
              <Typography variant="body2">Vehicles with RUL &lt;= 30 days</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: '#4caf50', color: 'white' }}>
            <CardContent>
              <Typography variant="h6">Healthy RUL</Typography>
              <Typography variant="h3">{healthyVehicles}</Typography>
              <Typography variant="body2">Vehicles with RUL &gt; 30 days</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Filters */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <TextField
                select
                label="Select Month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                size="small"
                sx={{ width: 200 }}
              >
                <MenuItem value="">All Months</MenuItem>
                {months.map((month) => (
                  <MenuItem key={month.value} value={month.value}>
                    {month.label}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                select
                label="Select Vehicle"
                value={selectedVehicle}
                onChange={(e) => setSelectedVehicle(e.target.value)}
                size="small"
                sx={{ width: 200 }}
              >
                <MenuItem value="All">All Vehicles</MenuItem>
                {vehicles.map((vehicle) => (
                  <MenuItem key={vehicle.id} value={vehicle.id}>
                    {vehicle.name}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                select
                label="RUL Category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                size="small"
                sx={{ width: 200 }}
              >
                <MenuItem value="All">All Categories</MenuItem>
                <MenuItem value="Critical">Critical</MenuItem>
                <MenuItem value="Preventive">Preventive</MenuItem>
                <MenuItem value="Healthy">Healthy</MenuItem>
              </TextField>
              <Button
                variant="contained"
                onClick={() => {
                  setSelectedMonth('');
                  setSelectedVehicle('All');
                  setCategoryFilter('All');
                }}
              >
                Reset Filters
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* RUL Trend Chart */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              RUL Trend Analysis
            </Typography>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis label={{ value: 'RUL (Days)', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                {selectedVehicle === 'All' ? (
                  vehicles.map((vehicle, index) => (
                    <Bar
                      key={vehicle.id}
                      dataKey={vehicle.name}
                      fill={['#f44336', '#2196f3', '#4caf50'][index % 3]}
                    />
                  ))
                ) : (
                  <Bar
                    dataKey={vehicles.find(v => v.id === selectedVehicle)?.name}
                    fill="#f44336"
                  />
                )}
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Detailed Report Table */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Detailed RUL Report
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Month</TableCell>
                    <TableCell>Vehicle ID</TableCell>
                    <TableCell>Vehicle Name</TableCell>
                    <TableCell>RUL (Days)</TableCell>
                    <TableCell>Category</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {reportData.map((row, index) => (
                    <TableRow 
                      key={index}
                      sx={{
                        '&:nth-of-type(odd)': { backgroundColor: 'action.hover' },
                        '&:hover': { backgroundColor: 'action.selected' },
                      }}
                    >
                      <TableCell>{row.month}</TableCell>
                      <TableCell>{row.vehicleId}</TableCell>
                      <TableCell>{row.vehicleName}</TableCell>
                      <TableCell>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 'bold',
                              color: row.rul <= 7 ? '#f44336' : row.rul <= 30 ? '#ff9800' : '#4caf50',
                              textShadow: '0 0 10px rgba(0,0,0,0.1)',
                              padding: '4px 8px',
                              borderRadius: '4px',
                              backgroundColor: row.rul <= 7 ? 'rgba(244, 67, 54, 0.1)' : 
                                            row.rul <= 30 ? 'rgba(255, 152, 0, 0.1)' : 
                                            'rgba(76, 175, 80, 0.1)',
                            }}
                          >
                            {row.rul}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            days remaining
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={row.category}
                          color={
                            row.category === 'Critical'
                              ? 'error'
                              : row.category === 'Preventive'
                              ? 'warning'
                              : 'success'
                          }
                          size="small"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Reports; 