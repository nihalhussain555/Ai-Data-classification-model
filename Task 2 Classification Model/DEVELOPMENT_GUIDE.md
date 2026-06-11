# Development Guide

A comprehensive guide for developers to understand and extend the AI Data Classification project.

---

## 📚 Architecture Overview

### High-Level Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                         │
│  Hero → DataUpload → DataPreview → DataSplit → Training    │
└──────────────────────────┬──────────────────────────────────┘
                           │ (HTTP + Axios)
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                    BACKEND (Flask)                          │
│  Route Handlers → Data Processing → ML Models → Evaluation │
└─────────────────────────────────────────────────────────────┘
```

### Component Communication

1. **Frontend** sends CSV data via `POST /api/train`
2. **Backend** receives data and parses it
3. **DataProcessor** cleans & splits the data
4. **ClassificationModel** trains algorithm
5. **Backend** returns metrics & confusion matrix
6. **Frontend** displays results with visualization

---

## 🧩 Frontend Architecture

### Component Hierarchy

```
App.js (Root State Manager)
├── Hero.jsx (Metrics Dashboard)
├── DataUpload.jsx (File Upload)
├── DataPreview.jsx (Data Table)
├── DataSplit.jsx (Train/Test Slider)
├── ModelTraining.jsx (Algorithm Selection + Training)
└── ConfusionMatrix.jsx (Results Display)
```

### State Management (App.js)

```javascript
// Core state variables
const [data, setData] = useState(null);              // Uploaded dataset
const [splitRatio, setSplitRatio] = useState(80);   // Train/test split %
const [trainingResults, setTrainingResults] = useState(null); // ML results
const [metrics, setMetrics] = useState({...});      // Dashboard metrics
```

### Key Props Flow

```
App
├── metrics → Hero (display)
├── data → DataPreview, DataSplit, ModelTraining
├── splitRatio → DataSplit, ModelTraining
└── trainingResults → ConfusionMatrix
```

### Adding a New Component

1. Create file in `frontend/src/components/NewComponent.jsx`
2. Import in `App.js`
3. Add to JSX tree
4. Pass necessary props from state

Example:
```javascript
// frontend/src/components/NewComponent.jsx
export default function NewComponent({ data, onUpdate }) {
  return <div>{data}</div>;
}

// In App.js
import NewComponent from "./components/NewComponent";

// In JSX
<NewComponent data={data} onUpdate={setData} />
```

---

## 🔧 Backend Architecture

### Flask Application Structure

```
app.py (Main Server)
├── /api/health (Health Check)
├── /api/algorithms (List Algorithms)
├── /api/sample-data (Get Sample Dataset)
└── /api/train (Main Training Endpoint)
    ├── Validation
    ├── Data Processing
    ├── Model Training
    └── Evaluation

models.py
├── DataProcessor (Data Handling)
│   ├── prepare_data() → Clean & Encode
│   └── split_data() → Train/Test Split
│
└── ClassificationModel (ML Pipeline)
    ├── __init__() → Create Model
    ├── train() → Fit Model
    └── evaluate() → Calculate Metrics

utils.py
├── format_response() → API Response
├── validate_csv_data() → Data Validation
└── get_sample_iris_data() → Demo Data
```

### Training Pipeline (Step-by-Step)

```python
# 1. Receive Request
POST /api/train
{
  "data": [...],
  "headers": [...],
  "algorithm": "logistic_regression",
  "test_size": 0.2
}

# 2. Validate Data
validate_csv_data(data, headers)

# 3. Process Data
processor = DataProcessor()
df = processor.prepare_data(data, headers)
X_train, X_test, y_train, y_test = processor.split_data(df, test_size)

# 4. Train Model
model = ClassificationModel(algorithm="logistic_regression")
model.train(X_train, y_train)

# 5. Evaluate
results = model.evaluate(X_test, y_test)

# 6. Return Results
{
  "accuracy": 0.95,
  "confusion_matrix": [[28, 2], [1, 29]],
  ...
}
```

### Adding a New Algorithm

1. **Add to ClassificationModel._create_model()**:

```python
def _create_model(self):
    algorithms = {
        'logistic_regression': LogisticRegression(...),
        'decision_tree': DecisionTreeClassifier(...),
        'knn': KNeighborsClassifier(...),
        'random_forest': RandomForestClassifier(...),
        'gradient_boosting': GradientBoostingClassifier(...),  # NEW
    }
    return algorithms.get(self.algorithm, ...)
```

2. **Add to API endpoint**:

```python
@app.route('/api/algorithms', methods=['GET'])
def get_algorithms():
    algorithms = [
        # ... existing algorithms ...
        {
            "id": "gradient_boosting",
            "name": "Gradient Boosting",
            "description": "Sequential ensemble method",
        }
    ]
    return jsonify(format_response(...))
```

3. **Update frontend** `ModelTraining.jsx` algorithms list

---

## 🎨 Styling & UI

### Tailwind CSS Utility Classes Used

```css
/* Spacing */
.p-4 → padding: 1rem
.mb-6 → margin-bottom: 1.5rem

/* Colors */
.bg-primary → background: #3b82f6 (Blue)
.text-gray-800 → text color: #1f2937

/* Responsive */
.grid-cols-1 md:grid-cols-2 → 1 col on mobile, 2 on desktop

/* Effects */
.shadow-card → box-shadow for cards
.hover:shadow-hover → shadow on hover
.transition-all → smooth animations
```

### Customizing Theme

Update `frontend/tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: "#3b82f6",      // Change primary color
      secondary: "#10b981",    // Change secondary
    },
  },
}
```

---

## 🔄 Data Flow Example: Training a Model

### User Perspective
```
User: Uploads CSV → Sets Split → Selects Algorithm → Clicks "Train"
Frontend: Collects Data → Sends POST /api/train
Backend: Processes → Trains → Returns Results
Frontend: Displays Accuracy + Confusion Matrix
```

### Code Perspective

**Frontend (App.js)**:
```javascript
const handleDataLoaded = (loadedData) => {
  setData(loadedData);
};

const handleTrainingComplete = (results) => {
  setTrainingResults(results);
  setMetrics({
    accuracy: `${(results.accuracy * 100).toFixed(2)}%`,
    status: "Model Trained"
  });
};
```

**Frontend (ModelTraining.jsx)**:
```javascript
const handleTrainModel = async () => {
  const response = await axios.post("http://localhost:5000/api/train", {
    data: data.rows,
    headers: data.headers,
    algorithm: selectedAlgorithm,
    test_size: (100 - splitRatio) / 100,
  });
  
  onTrainingComplete(response.data);
};
```

**Backend (app.py)**:
```python
@app.route('/api/train', methods=['POST'])
def train_model():
    data = request.json.get('data')
    headers = request.json.get('headers')
    algorithm = request.json.get('algorithm')
    
    processor = DataProcessor()
    df = processor.prepare_data(data, headers)
    X_train, X_test, y_train, y_test = processor.split_data(df, test_size)
    
    model = ClassificationModel(algorithm)
    model.train(X_train, y_train)
    results = model.evaluate(X_test, y_test)
    
    return jsonify(results)
```

---

## 🧪 Testing

### Frontend Testing (Jest + React Testing Library)

```javascript
// Example test in frontend/src/components/Hero.test.js
import { render, screen } from '@testing-library/react';
import Hero from './Hero';

test('renders hero with title', () => {
  render(<Hero metrics={{ datasetSize: '100', accuracy: '95%' }} />);
  expect(screen.getByText(/AI Data Classification/i)).toBeInTheDocument();
});
```

### Backend Testing (Pytest)

```python
# Example test in backend/test_models.py
import pytest
from models import DataProcessor, ClassificationModel

def test_data_processor():
    processor = DataProcessor()
    data = [{"f1": 1, "target": "A"}, {"f1": 2, "target": "B"}]
    df = processor.prepare_data(data, ["f1", "target"])
    assert len(df) == 2

def test_model_training():
    model = ClassificationModel("logistic_regression")
    X = [[1, 2], [2, 3], [1, 3], [2, 2]]
    y = [0, 1, 0, 1]
    model.train(X, y)
    assert model.model is not None
```

### Running Tests

```bash
# Frontend
cd frontend
npm test

# Backend
cd backend
pytest
```

---

## 🚀 Performance Optimization

### Frontend Optimization

1. **Code Splitting**: React.lazy() for large components
2. **Memoization**: React.memo() for expensive components
3. **State Optimization**: Avoid prop drilling with Context API

```javascript
// Use React.memo to prevent unnecessary re-renders
const DataPreview = React.memo(({ data }) => {
  return <table>{/* ... */}</table>;
});
```

### Backend Optimization

1. **Caching**: Cache sample data in memory
2. **Data Validation**: Early return on invalid input
3. **Efficient Splitting**: Use numpy for vectorized operations

```python
# Cache sample data
CACHED_SAMPLE_DATA = None

def get_sample_data():
    global CACHED_SAMPLE_DATA
    if CACHED_SAMPLE_DATA is None:
        CACHED_SAMPLE_DATA = get_sample_iris_data()
    return CACHED_SAMPLE_DATA
```

---

## 🐛 Debugging Tips

### Frontend Debugging

```javascript
// React DevTools
// Install: Chrome Web Store extension "React Developer Tools"

// Console logging
console.log('Data:', data);
console.error('Error:', error);

// Network tab
// Check XHR requests to backend API
```

### Backend Debugging

```python
# Flask debug mode
export FLASK_DEBUG=1
python app.py

# Logging
import logging
logging.info('Training model...')
logging.error('Error occurred')

# Breakpoints (with debugger)
import pdb; pdb.set_trace()
```

---

## 📦 Dependencies Overview

### Frontend Dependencies
- **react**: Core UI library
- **axios**: HTTP client
- **tailwindcss**: Styling framework
- **lucide-react**: Icons library

### Backend Dependencies
- **Flask**: Web framework
- **scikit-learn**: ML algorithms
- **pandas**: Data manipulation
- **numpy**: Numerical computing

### Update Dependencies

```bash
# Frontend
cd frontend
npm outdated  # Check for updates
npm update    # Update packages

# Backend
pip list --outdated
pip install --upgrade package-name
```

---

## 🔐 Security Considerations

### Frontend
- Validate user input before sending to backend
- Sanitize CSV data to prevent injection
- Use HTTPS in production

### Backend
- Always validate incoming data
- Use input bounds checking
- Implement CORS properly
- Rate limiting (future)
- Use environment variables for secrets

```python
# Example validation
if not isinstance(test_size, (int, float)) or not 0 < test_size < 1:
    return error_response("Invalid test_size")
```

---

## 📝 Code Style Guide

### Python (PEP 8)
```python
# Good
def calculate_accuracy(y_true, y_pred):
    """Calculate model accuracy."""
    correct = sum(y_true == y_pred)
    return correct / len(y_true)

# Bad
def calc_acc(yt,yp):
    return sum(yt==yp)/len(yt)
```

### JavaScript (ESLint)
```javascript
// Good
const trainModel = async () => {
  try {
    const response = await fetchData();
    return response.data;
  } catch (error) {
    console.error('Error:', error);
  }
};

// Bad
const trainModel = () => {
  fetchData().then(r => alert(r));
};
```

---

## 🎯 Contributing Workflow

1. **Fork** → Clone → Create branch
2. **Make changes** → Follow style guide
3. **Test** → Run full test suite
4. **Commit** → Write descriptive message
5. **Push** → Create Pull Request
6. **Review** → Address feedback
7. **Merge** → Update main branch

---

## 📚 Additional Resources

- Flask Docs: https://flask.palletsprojects.com/
- Scikit-Learn Guide: https://scikit-learn.org/stable/user_guide.html
- React Hooks: https://react.dev/reference/react/hooks
- Tailwind Reference: https://tailwindcss.com/docs
- Pandas Guide: https://pandas.pydata.org/docs/

---

**Happy Coding! 🚀**

*Last Updated: 2024*
*Version: 1.0.0*
