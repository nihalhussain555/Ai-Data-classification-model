"""
Main Flask Application
AI Data Classification Web Service
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import logging
from models import DataProcessor, ClassificationModel
from utils import format_response, json_encoder, validate_csv_data

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify(format_response(message="Backend is running")), 200


@app.route('/api/train', methods=['POST'])
def train_model():
    """
    Train classification model
    
    Expected JSON payload:
    {
        "data": [{"feature1": value, ..., "target": value}, ...],
        "headers": ["feature1", ..., "target"],
        "algorithm": "logistic_regression|decision_tree|knn|random_forest",
        "test_size": 0.2
    }
    """
    try:
        # Validate request
        if not request.json:
            return jsonify(format_response(
                success=False,
                message="No JSON data provided"
            )), 400
        
        data = request.json.get('data', [])
        headers = request.json.get('headers', [])
        algorithm = request.json.get('algorithm', 'logistic_regression')
        test_size = request.json.get('test_size', 0.2)
        
        # Validate data
        is_valid, error_msg = validate_csv_data(data, headers)
        if not is_valid:
            return jsonify(format_response(
                success=False,
                message=error_msg
            )), 400
        
        logger.info(f"Training model with algorithm: {algorithm}")
        logger.info(f"Dataset size: {len(data)} rows, {len(headers)} columns")
        
        # Process data
        processor = DataProcessor()
        df = processor.prepare_data(data, headers)
        X_train, X_test, y_train, y_test = processor.split_data(df, test_size=test_size)
        
        # Train model
        model = ClassificationModel(algorithm=algorithm)
        model.train(X_train, y_train)
        
        # Evaluate model
        results = model.evaluate(X_test, y_test)
        results['algorithm'] = algorithm
        results['training_samples'] = len(X_train)
        results['testing_samples'] = len(X_test)
        
        logger.info(f"Model trained successfully. Accuracy: {results['accuracy']:.4f}")
        
        return jsonify(format_response(
            success=True,
            message="Model trained successfully",
            data=results
        )), 200
        
    except Exception as e:
        logger.error(f"Error training model: {str(e)}")
        return jsonify(format_response(
            success=False,
            message=f"Error training model: {str(e)}"
        )), 500


@app.route('/api/sample-data', methods=['GET'])
def get_sample_data():
    """
    Get sample dataset for testing
    Returns Iris dataset
    """
    try:
        from utils import get_sample_iris_data
        data, headers = get_sample_iris_data()
        
        return jsonify(format_response(
            success=True,
            message="Sample data retrieved",
            data={
                'data': data,
                'headers': headers,
                'description': 'Iris Dataset - Simple classification example'
            }
        )), 200
        
    except Exception as e:
        logger.error(f"Error getting sample data: {str(e)}")
        return jsonify(format_response(
            success=False,
            message=f"Error getting sample data: {str(e)}"
        )), 500


@app.route('/api/algorithms', methods=['GET'])
def get_algorithms():
    """
    Get available classification algorithms
    """
    algorithms = [
        {
            "id": "logistic_regression",
            "name": "Logistic Regression",
            "description": "Fast, interpretable linear classifier",
        },
        {
            "id": "decision_tree",
            "name": "Decision Tree",
            "description": "Non-linear, tree-based classifier",
        },
        {
            "id": "knn",
            "name": "K-Nearest Neighbors",
            "description": "Instance-based, simple classifier",
        },
        {
            "id": "random_forest",
            "name": "Random Forest",
            "description": "Ensemble method, high accuracy",
        },
    ]
    
    return jsonify(format_response(
        success=True,
        message="Algorithms retrieved",
        data=algorithms
    )), 200


@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify(format_response(
        success=False,
        message="Endpoint not found"
    )), 404


@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return jsonify(format_response(
        success=False,
        message="Internal server error"
    )), 500


if __name__ == '__main__':
    print("=" * 60)
    print("AI Data Classification Backend")
    print("=" * 60)
    print("Starting Flask server on http://localhost:5000")
    print("CORS enabled - accepting requests from frontend")
    print("=" * 60)
    app.run(debug=True, host='0.0.0.0', port=5000)
