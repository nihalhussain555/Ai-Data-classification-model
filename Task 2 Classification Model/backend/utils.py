"""
Utility functions for data handling and processing
"""

import json
import numpy as np


def format_response(success=True, message="", data=None):
    """
    Format API response
    
    Args:
        success: Boolean indicating success
        message: Response message
        data: Response data
        
    Returns:
        Dictionary with formatted response
    """
    return {
        'success': success,
        'message': message,
        'data': data or {}
    }


def json_encoder(obj):
    """Custom JSON encoder for numpy types"""
    if isinstance(obj, (np.integer, np.floating)):
        return float(obj)
    if isinstance(obj, np.ndarray):
        return obj.tolist()
    raise TypeError(f"Object of type {type(obj)} is not JSON serializable")


def validate_csv_data(data, headers):
    """
    Validate CSV data structure
    
    Args:
        data: List of row dictionaries
        headers: List of column names
        
    Returns:
        Tuple of (is_valid, error_message)
    """
    if not data or not headers:
        return False, "Empty data or headers"
    
    if len(data) < 2:
        return False, "At least 2 rows required for training"
    
    if len(headers) < 2:
        return False, "At least 2 columns required (features + target)"
    
    return True, ""


def get_sample_iris_data():
    """
    Get sample Iris dataset for demonstration
    
    Returns:
        Tuple of (data, headers)
    """
    # Simplified Iris dataset
    iris_data = [
        {"sepal_length": 5.1, "sepal_width": 3.5, "petal_length": 1.4, "petal_width": 0.2, "species": "setosa"},
        {"sepal_length": 7.0, "sepal_width": 3.2, "petal_length": 4.7, "petal_width": 1.4, "species": "versicolor"},
        {"sepal_length": 6.3, "sepal_width": 3.3, "petal_length": 6.0, "petal_width": 2.5, "species": "virginica"},
        {"sepal_length": 4.9, "sepal_width": 3.0, "petal_length": 1.4, "petal_width": 0.2, "species": "setosa"},
        {"sepal_length": 6.4, "sepal_width": 2.8, "petal_length": 5.6, "petal_width": 2.1, "species": "virginica"},
        {"sepal_length": 6.2, "sepal_width": 2.9, "petal_length": 4.6, "petal_width": 1.6, "species": "versicolor"},
        {"sepal_length": 5.2, "sepal_width": 3.4, "petal_length": 1.4, "petal_width": 0.2, "species": "setosa"},
        {"sepal_length": 6.7, "sepal_width": 3.1, "petal_length": 5.6, "petal_width": 2.4, "species": "virginica"},
        {"sepal_length": 5.9, "sepal_width": 3.0, "petal_length": 4.2, "petal_width": 1.5, "species": "versicolor"},
        {"sepal_length": 5.0, "sepal_width": 3.3, "petal_length": 1.4, "petal_width": 0.2, "species": "setosa"},
        {"sepal_length": 6.5, "sepal_width": 3.0, "petal_length": 5.5, "petal_width": 1.8, "species": "virginica"},
        {"sepal_length": 6.1, "sepal_width": 2.8, "petal_length": 4.0, "petal_width": 1.3, "species": "versicolor"},
        {"sepal_length": 5.3, "sepal_width": 3.7, "petal_length": 1.5, "petal_width": 0.2, "species": "setosa"},
        {"sepal_length": 6.9, "sepal_width": 3.1, "petal_length": 5.4, "petal_width": 2.1, "species": "virginica"},
        {"sepal_length": 6.0, "sepal_width": 2.7, "petal_length": 5.1, "petal_width": 1.6, "species": "virginica"},
    ]
    
    headers = ["sepal_length", "sepal_width", "petal_length", "petal_width", "species"]
    
    return iris_data, headers
