import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  useTheme,
  CircularProgress,
  Alert,
  Divider,
} from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  height: '100%',
  display: 'flex',
  flexDirection: 'column'
}));

// Scaler parameters (these should match your trained model's scaler)
const scalerParams = {
  mean: {
    Usage_Intensity: 12.0,
    Power_Consumption: 50.0,
    Route_Roughness: 5.5,
    Load_Weight: 25.0,
    Mechanical_Stress: 5.5,
    Driving_Speed: 60.0,
    Charge_Cycles: 5.0,
    Battery_Temperature: 25.0,
    Ambient_Humidity: 50.0,
    Motor_Torque: 500.0
  },
  scale: {
    Usage_Intensity: 4.0,
    Power_Consumption: 20.0,
    Route_Roughness: 2.0,
    Load_Weight: 10.0,
    Mechanical_Stress: 2.0,
    Driving_Speed: 15.0,
    Charge_Cycles: 2.0,
    Battery_Temperature: 10.0,
    Ambient_Humidity: 20.0,
    Motor_Torque: 200.0
  }
};

const RULPrediction = () => {
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState(null);
  const [inputData, setInputData] = useState({
    Usage_Intensity: '',
    Power_Consumption: '',
    Route_Roughness: '',
    Load_Weight: '',
    Mechanical_Stress: '',
    Driving_Speed: '',
    Charge_Cycles: '',
    Battery_Temperature: '',
    Ambient_Humidity: '',
    Motor_Torque: ''
  });

  // Function to scale input data
  const scaleInputData = (data) => {
    const scaledData = {};
    Object.keys(data).forEach(key => {
      if (data[key] !== '') {
        scaledData[key] = (parseFloat(data[key]) - scalerParams.mean[key]) / scalerParams.scale[key];
      }
    });
    return scaledData;
  };

  const handleInputChange = (field) => (event) => {
    const value = event.target.value;
    // Only allow numbers and decimal points
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setInputData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    setPrediction(null);

    try {
      // Validate all fields are filled
      const emptyFields = Object.entries(inputData)
        .filter(([_, value]) => value === '')
        .map(([key]) => key);

      if (emptyFields.length > 0) {
        throw new Error(`Please fill in all fields. Missing: ${emptyFields.join(', ')}`);
      }

      // Convert all input values to numbers and validate
      const numericData = {};
      Object.entries(inputData).forEach(([key, value]) => {
        const numValue = parseFloat(value);
        if (isNaN(numValue)) {
          throw new Error(`Invalid value for ${key}: ${value}`);
        }
        numericData[key] = numValue;
      });

      // Scale the input data
      const scaledData = {};
      Object.entries(numericData).forEach(([key, value]) => {
        scaledData[key] = (value - scalerParams.mean[key]) / scalerParams.scale[key];
      });

      console.log('Raw input data:', numericData); // Debug log
      console.log('Scaled data:', scaledData); // Debug log

      // Prepare the data for the API
      const predictionData = {
        Usage_Intensity: scaledData.Usage_Intensity,
        Power_Consumption: scaledData.Power_Consumption,
        Route_Roughness: scaledData.Route_Roughness,
        Load_Weight: scaledData.Load_Weight,
        Mechanical_Stress: scaledData.Mechanical_Stress,
        Driving_Speed: scaledData.Driving_Speed,
        Charge_Cycles: scaledData.Charge_Cycles,
        Battery_Temperature: scaledData.Battery_Temperature,
        Ambient_Humidity: scaledData.Ambient_Humidity,
        Motor_Torque: scaledData.Motor_Torque
      };

      console.log('Sending prediction data:', predictionData); // Debug log

      // Make API call to your prediction endpoint
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(predictionData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get prediction');
      }

      const result = await response.json();
      console.log('Received prediction result:', result); // Debug log
      
      // Update to use the 'rul' field from the API response
      setPrediction(result.rul);
    } catch (err) {
      setError(err.message);
      console.error('Prediction error:', err); // Debug log
    } finally {
      setLoading(false);
    }
  };

  const getRULCategory = (rul) => {
    if (rul <= 7) return { status: 'Critical', color: theme.palette.error.main };
    if (rul <= 30) return { status: 'Preventive', color: theme.palette.warning.main };
    return { status: 'Healthy', color: theme.palette.success.main };
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 600 }}>
        RUL Prediction
      </Typography>

      <Grid container spacing={3}>
        {/* Input Form */}
        <Grid item xs={12} md={8}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>
              Vehicle Parameters
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Usage Intensity"
                  type="number"
                  value={inputData.Usage_Intensity}
                  onChange={handleInputChange('Usage_Intensity')}
                  inputProps={{ min: 0, max: 24, step: 0.1 }}
                  helperText="hours/day"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Power Consumption"
                  type="number"
                  value={inputData.Power_Consumption}
                  onChange={handleInputChange('Power_Consumption')}
                  inputProps={{ min: 0, max: 100, step: 0.1 }}
                  helperText="kWh"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Route Roughness"
                  type="number"
                  value={inputData.Route_Roughness}
                  onChange={handleInputChange('Route_Roughness')}
                  inputProps={{ min: 1, max: 10, step: 0.1 }}
                  helperText="scale 1-10"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Load Weight"
                  type="number"
                  value={inputData.Load_Weight}
                  onChange={handleInputChange('Load_Weight')}
                  inputProps={{ min: 0, max: 50, step: 0.1 }}
                  helperText="tons"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Mechanical Stress"
                  type="number"
                  value={inputData.Mechanical_Stress}
                  onChange={handleInputChange('Mechanical_Stress')}
                  inputProps={{ min: 1, max: 10, step: 0.1 }}
                  helperText="scale 1-10"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Driving Speed"
                  type="number"
                  value={inputData.Driving_Speed}
                  onChange={handleInputChange('Driving_Speed')}
                  inputProps={{ min: 0, max: 120, step: 1 }}
                  helperText="km/h"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Charge Cycles"
                  type="number"
                  value={inputData.Charge_Cycles}
                  onChange={handleInputChange('Charge_Cycles')}
                  inputProps={{ min: 0, max: 10, step: 0.1 }}
                  helperText="cycles/day"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Battery Temperature"
                  type="number"
                  value={inputData.Battery_Temperature}
                  onChange={handleInputChange('Battery_Temperature')}
                  inputProps={{ min: -20, max: 60, step: 0.1 }}
                  helperText="°C"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Ambient Humidity"
                  type="number"
                  value={inputData.Ambient_Humidity}
                  onChange={handleInputChange('Ambient_Humidity')}
                  inputProps={{ min: 0, max: 100, step: 0.1 }}
                  helperText="%"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Motor Torque"
                  type="number"
                  value={inputData.Motor_Torque}
                  onChange={handleInputChange('Motor_Torque')}
                  inputProps={{ min: 0, max: 1000, step: 1 }}
                  helperText="Nm"
                />
              </Grid>
            </Grid>

            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                variant="contained"
                color="primary"
                onClick={handlePredict}
                disabled={loading}
                sx={{ minWidth: 120 }}
              >
                {loading ? <CircularProgress size={24} /> : 'Predict RUL'}
              </Button>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {error}
              </Alert>
            )}
          </StyledPaper>
        </Grid>

        {/* Prediction Result */}
        <Grid item xs={12} md={4}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>
              Prediction Result
            </Typography>
            {prediction !== null ? (
              <Box>
                <Card sx={{ mb: 2 }}>
                  <CardContent>
                    <Typography variant="h3" align="center" gutterBottom>
                      {Math.round(prediction)} days
                    </Typography>
                    <Typography variant="subtitle1" align="center" color="textSecondary">
                      Remaining Useful Life
                    </Typography>
                  </CardContent>
                </Card>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    Status
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      color: getRULCategory(prediction).color,
                      fontWeight: 'bold'
                    }}
                  >
                    {getRULCategory(prediction).status}
                  </Typography>
                </Box>

                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    Recommendations
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {prediction <= 7
                      ? 'Immediate maintenance required. Schedule service as soon as possible.'
                      : prediction <= 30
                      ? 'Plan maintenance within the next few weeks.'
                      : 'Regular maintenance schedule is sufficient.'}
                  </Typography>
                </Box>
              </Box>
            ) : (
              <Typography color="textSecondary" align="center">
                Enter vehicle parameters and click "Predict RUL" to see the prediction
              </Typography>
            )}
          </StyledPaper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default RULPrediction; 