import React from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Card,
  CardContent,
  Button,
} from '@mui/material';
import {
  Warning as WarningIcon,
  Schedule as ScheduleIcon,
  Build as BuildIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';

// Dummy data
const criticalAlerts = [
  {
    id: 1,
    vehicleId: 'V001',
    component: 'Battery',
    severity: 'High',
    message: 'Battery health below 20%, immediate replacement needed',
    timestamp: '2024-03-15 10:30',
  },
  {
    id: 2,
    vehicleId: 'V003',
    component: 'Brakes',
    severity: 'Medium',
    message: 'Brake pad wear at 80%, schedule maintenance',
    timestamp: '2024-03-15 09:15',
  },
];

const scheduledMaintenance = [
  {
    id: 1,
    vehicleId: 'V002',
    type: 'Regular Service',
    date: '2024-03-20',
    components: ['Oil Change', 'Filter Replacement', 'Tire Rotation'],
    status: 'Scheduled',
  },
  {
    id: 2,
    vehicleId: 'V001',
    type: 'Battery Replacement',
    date: '2024-03-18',
    components: ['Battery Replacement', 'System Check'],
    status: 'Pending',
  },
];

const MaintenanceAlerts = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Maintenance Alerts
      </Typography>

      <Grid container spacing={3}>
        {/* Critical Alerts */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Critical Alerts
            </Typography>
            <List>
              {criticalAlerts.map((alert) => (
                <ListItem
                  key={alert.id}
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 1,
                    mb: 1,
                  }}
                >
                  <ListItemIcon>
                    <WarningIcon color="error" />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="subtitle1">
                          {alert.vehicleId} - {alert.component}
                        </Typography>
                        <Chip
                          label={alert.severity}
                          color={alert.severity === 'High' ? 'error' : 'warning'}
                          size="small"
                        />
                      </Box>
                    }
                    secondary={
                      <>
                        <Typography variant="body2">{alert.message}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {alert.timestamp}
                        </Typography>
                      </>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Scheduled Maintenance */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Scheduled Maintenance
            </Typography>
            <List>
              {scheduledMaintenance.map((maintenance) => (
                <Card key={maintenance.id} sx={{ mb: 2 }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="subtitle1">
                        {maintenance.vehicleId} - {maintenance.type}
                      </Typography>
                      <Chip
                        label={maintenance.status}
                        color={maintenance.status === 'Scheduled' ? 'primary' : 'warning'}
                        size="small"
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Date: {maintenance.date}
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                      <Typography variant="body2" gutterBottom>
                        Components:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {maintenance.components.map((component, index) => (
                          <Chip
                            key={index}
                            label={component}
                            size="small"
                            icon={<BuildIcon />}
                          />
                        ))}
                      </Box>
                    </Box>
                    <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<ScheduleIcon />}
                      >
                        Reschedule
                      </Button>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<CheckCircleIcon />}
                      >
                        Mark Complete
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default MaintenanceAlerts; 