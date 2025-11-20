import tensorflow as tf
import tensorflowjs as tfjs

# Load the Keras model
model = tf.keras.models.load_model('best_tuned_model.h5')

# Convert and save the model
tfjs.converters.save_keras_model(model, 'public/model') 