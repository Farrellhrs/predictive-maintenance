from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
from tensorflow.keras.losses import MeanSquaredError
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Load the model with custom objects
custom_objects = {
    'mse': MeanSquaredError()
}

# Load the model
model = tf.keras.models.load_model('REAL_best_tuned_model.h5', custom_objects=custom_objects)

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        logger.info(f"Received data: {data}")
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
            
        # Check if all required features are present
        required_features = [
            'Usage_Intensity', 'Power_Consumption', 'Route_Roughness',
            'Load_Weight', 'Mechanical_Stress', 'Driving_Speed',
            'Charge_Cycles', 'Battery_Temperature', 'Ambient_Humidity',
            'Motor_Torque'
        ]
        
        missing_features = [f for f in required_features if f not in data]
        if missing_features:
            return jsonify({
                'error': f'Missing features: {", ".join(missing_features)}'
            }), 400
            
        # Extract features in the correct order
        features = [
            float(data['Usage_Intensity']),
            float(data['Power_Consumption']),
            float(data['Route_Roughness']),
            float(data['Load_Weight']),
            float(data['Mechanical_Stress']),
            float(data['Driving_Speed']),
            float(data['Charge_Cycles']),
            float(data['Battery_Temperature']),
            float(data['Ambient_Humidity']),
            float(data['Motor_Torque'])
        ]
        
        logger.info(f"Processed features: {features}")
        
        # Convert to numpy array and reshape for prediction
        features_array = np.array(features).reshape(1, -1)
        
        # Make prediction
        prediction = model.predict(features_array, verbose=0)[0][0]
        logger.info(f"Raw prediction: {prediction}")
        
        # Determine category
        category = 'Critical' if prediction <= 7 else 'Preventive' if prediction <= 30 else 'Healthy'
        
        response = {
            'rul': float(prediction),
            'category': category
        }
        logger.info(f"Sending response: {response}")
        
        return jsonify(response)
        
    except ValueError as ve:
        logger.error(f"Value error: {str(ve)}")
        return jsonify({'error': f'Invalid input values: {str(ve)}'}), 400
    except Exception as e:
        logger.error(f"Unexpected error: {str(e)}")
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(port=5000) 