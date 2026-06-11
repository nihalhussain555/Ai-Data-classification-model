# API Request Examples

This file contains curl and JavaScript examples for all API endpoints.

## Health Check

### cURL
```bash
curl -X GET http://localhost:5000/api/health
```

### JavaScript (Fetch)
```javascript
fetch('http://localhost:5000/api/health')
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## Get Available Algorithms

### cURL
```bash
curl -X GET http://localhost:5000/api/algorithms
```

### JavaScript (Axios)
```javascript
import axios from 'axios';

axios.get('http://localhost:5000/api/algorithms')
  .then(res => console.log(res.data.data))
  .catch(err => console.error(err));
```

---

## Get Sample Data

### cURL
```bash
curl -X GET http://localhost:5000/api/sample-data
```

### JavaScript
```javascript
const getSampleData = async () => {
  const response = await axios.get('http://localhost:5000/api/sample-data');
  return response.data.data;
};
```

---

## Train Model (Main Endpoint)

### cURL
```bash
curl -X POST http://localhost:5000/api/train \
  -H "Content-Type: application/json" \
  -d '{
    "data": [
      {"sepal_length": 5.1, "sepal_width": 3.5, "petal_length": 1.4, "petal_width": 0.2, "species": "setosa"},
      {"sepal_length": 7.0, "sepal_width": 3.2, "petal_length": 4.7, "petal_width": 1.4, "species": "versicolor"},
      {"sepal_length": 6.3, "sepal_width": 3.3, "petal_length": 6.0, "petal_width": 2.5, "species": "virginica"}
    ],
    "headers": ["sepal_length", "sepal_width", "petal_length", "petal_width", "species"],
    "algorithm": "logistic_regression",
    "test_size": 0.2
  }'
```

### Python (Requests)
```python
import requests
import json

data = {
    "data": [
        {"sepal_length": 5.1, "sepal_width": 3.5, "petal_length": 1.4, "petal_width": 0.2, "species": "setosa"},
        {"sepal_length": 7.0, "sepal_width": 3.2, "petal_length": 4.7, "petal_width": 1.4, "species": "versicolor"},
        {"sepal_length": 6.3, "sepal_width": 3.3, "petal_length": 6.0, "petal_width": 2.5, "species": "virginica"}
    ],
    "headers": ["sepal_length", "sepal_width", "petal_length", "petal_width", "species"],
    "algorithm": "logistic_regression",
    "test_size": 0.2
}

response = requests.post('http://localhost:5000/api/train', json=data)
results = response.json()
print(f"Accuracy: {results['data']['accuracy']}")
print(f"Confusion Matrix: {results['data']['confusion_matrix']}")
```

### JavaScript (Axios)
```javascript
const trainModel = async (csvData, headers, algorithm = 'logistic_regression') => {
  try {
    const response = await axios.post('http://localhost:5000/api/train', {
      data: csvData,
      headers: headers,
      algorithm: algorithm,
      test_size: 0.2
    });
    
    const results = response.data.data;
    console.log(`Accuracy: ${(results.accuracy * 100).toFixed(2)}%`);
    console.log('Confusion Matrix:', results.confusion_matrix);
    return results;
  } catch (error) {
    console.error('Training error:', error);
  }
};

// Usage
trainModel(myData, myHeaders, 'random_forest');
```

---

## Sample Response Format

### Success Response (Training)
```json
{
  "success": true,
  "message": "Model trained successfully",
  "data": {
    "accuracy": 0.95,
    "precision": 0.94,
    "recall": 0.95,
    "f1": 0.945,
    "confusion_matrix": [
      [28, 2],
      [1, 29]
    ],
    "class_labels": ["setosa", "versicolor"],
    "algorithm": "logistic_regression",
    "training_samples": 80,
    "testing_samples": 20
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "At least 2 rows required for training",
  "data": {}
}
```

---

## Testing with Postman

1. **Import Collection**
   - New → HTTP Request

2. **Setup Variables**
   - Base URL: `http://localhost:5000`

3. **Create Requests**
   - GET `/api/health`
   - GET `/api/algorithms`
   - GET `/api/sample-data`
   - POST `/api/train` (use raw JSON body)

4. **Save Responses**
   - Use "Tests" tab to validate responses

---

## Rate Limiting (Future)

Once implemented:
```
Rate Limit: 100 requests per minute
Headers: X-RateLimit-Limit, X-RateLimit-Remaining
```

---

## Troubleshooting API Calls

### "Connection refused"
- Backend not running: `python app.py`

### "CORS error"
- Check Flask-CORS is installed: `pip install Flask-CORS`
- Verify app has CORS(app) initialization

### "Invalid JSON"
- Validate JSON syntax: https://jsonlint.com
- Check Content-Type header: `application/json`

### "400 Bad Request"
- Verify all required fields present
- Check data format matches schema
- Look at server logs for details

---

**Happy Testing! 🚀**
