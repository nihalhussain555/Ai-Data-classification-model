# 🤖 AI Data Classification Web Application

> **Project 2: Data Classification Using AI** — An interactive machine learning platform built for the AI Internship program.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.8+](https://img.shields.io/badge/Python-3.8%2B-blue)](https://www.python.org/)
[![React 18+](https://img.shields.io/badge/React-18%2B-blue)](https://reactjs.org/)
[![Flask 3.0+](https://img.shields.io/badge/Flask-3.0%2B-green)](https://flask.palletsprojects.com/)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Usage Guide](#-usage-guide)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Future Scope](#-future-scope)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**AI Data Classification** is a fully interactive web application designed to demonstrate supervised learning fundamentals. This project showcases the complete machine learning workflow—from data ingestion through model evaluation—in a user-friendly, real-time interface.

**Use Cases:**
- 📚 **Educational**: Learn ML concepts interactively
- 🔬 **Prototyping**: Quickly test classification ideas
- 🎓 **Portfolio**: Demonstrate full-stack ML competency

---

## ✨ Key Features

### 1. **Dashboard & Metrics**
- Real-time metrics display (Dataset Size, Accuracy, Algorithm, Status)
- Professional, responsive hero section
- Key performance indicators at a glance

### 2. **Step 1: Data Ingestion & Understanding**
- 📁 CSV file upload with drag-and-drop support
- 📊 Live data preview (first 10 rows)
- Automatic data validation
- Support for categorical and numerical features
- Fallback sample Iris dataset included

### 3. **Step 2: Data Preprocessing**
- 🎚️ Interactive train/test split slider (10–90%)
- Real-time data distribution visualization
- Smart data stratification to maintain class balance
- Automatic encoding of categorical variables

### 4. **Step 3: Model Training & Evaluation**
- 🧠 **4 Classification Algorithms:**
  - Logistic Regression (Linear, fast)
  - Decision Tree (Non-linear, interpretable)
  - K-Nearest Neighbors (Instance-based)
  - Random Forest (Ensemble, high accuracy)
- One-click model training
- Instant performance feedback

### 5. **Results & Evaluation**
- 📈 Accuracy, Precision, Recall, F1-Score metrics
- 🔥 Interactive confusion matrix
- Color-coded cell values (green=correct, red=incorrect)
- Exportable results

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React.js 18+ with Hooks
- **Styling**: Tailwind CSS 3 (modern, responsive, zero-config)
- **Icons**: Lucide React (professional SVG icons)
- **HTTP Client**: Axios (promise-based)
- **Visualization**: Chart.js + React ChartJS2
- **Build**: Create React App (CRA)

### Backend
- **Framework**: Flask 3.0 (lightweight, Python-based)
- **ML Libraries**: Scikit-Learn 1.3.2 (industry-standard)
- **Data Processing**: Pandas 2.0, NumPy 1.24
- **CORS**: Flask-CORS (enables frontend-backend communication)
- **Server**: Werkzeug (Flask's WSGI server)

### Data Format
- **Input**: CSV files with headers
- **Processing**: In-memory (Pandas DataFrames)
- **Storage**: Session-based (no database required)

---

## 📁 Project Structure

```
Project 2 Classification Model/
│
├── frontend/                          # React Frontend Application
│   ├── public/
│   │   └── index.html                # HTML entry point
│   ├── src/
│   │   ├── components/
│   │   │   ├── Hero.jsx              # Dashboard header & metrics
│   │   │   ├── DataUpload.jsx        # CSV upload component
│   │   │   ├── DataPreview.jsx       # Data table preview
│   │   │   ├── DataSplit.jsx         # Train/test split slider
│   │   │   ├── ModelTraining.jsx     # Algorithm selection & training
│   │   │   └── ConfusionMatrix.jsx   # Results visualization
│   │   ├── App.js                    # Main app component
│   │   ├── index.js                  # React entry point
│   │   └── index.css                 # Global styles
│   ├── package.json                  # Frontend dependencies
│   ├── tailwind.config.js            # Tailwind configuration
│   ├── postcss.config.js             # PostCSS configuration
│   └── .gitignore
│
├── backend/                           # Python Flask Backend
│   ├── app.py                        # Flask application & API routes
│   ├── models.py                     # ML model classes
│   │   ├── DataProcessor            # Data preparation
│   │   └── ClassificationModel      # Model training & evaluation
│   ├── utils.py                      # Utility functions
│   ├── data/
│   │   └── iris_sample.csv          # Sample dataset
│   ├── requirements.txt              # Python dependencies
│   └── .gitignore
│
├── README.md                         # This file
└── .gitignore                        # Root .gitignore
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** 16+ and npm/yarn
- **Python** 3.8+
- **Git** (optional, for version control)

### Option 1: Quick Start (Both Frontend & Backend)

#### Step 1: Clone or Extract Project
```bash
# Navigate to project root
cd "Task 2 Classification Model"
```

#### Step 2: Setup Backend
```bash
# Navigate to backend directory
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start backend server
python app.py
```

Expected output:
```
============================================================
AI Data Classification Backend
============================================================
Starting Flask server on http://localhost:5000
CORS enabled - accepting requests from frontend
============================================================
```

#### Step 3: Setup Frontend (in a new terminal)
```bash
# Navigate to frontend directory from project root
cd frontend

# Install dependencies (first time only)
npm install
# or
yarn install

# Start development server
npm start
# or
yarn start
```

Expected output:
```
On Your Network:  http://localhost:3000
Local:            http://localhost:3000
```

#### Step 4: Open Application
Navigate to `http://localhost:3000` in your browser. You should see:
- Blue hero section at the top
- Metrics dashboard
- "Step 1: Data Ingestion & Understanding" section

---

### Option 2: Backend Only (API Development)

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
# or: source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
python app.py
```

Test API:
```bash
# Health check
curl http://localhost:5000/api/health

# Get available algorithms
curl http://localhost:5000/api/algorithms

# Get sample data
curl http://localhost:5000/api/sample-data
```

---

### Option 3: Frontend Only (UI Development)

```bash
cd frontend
npm install
npm start
```

**Note:** Frontend will fail API calls without a running backend. Use mock data in development if needed.

---

## 📖 Usage Guide

### Workflow: Complete Classification Pipeline

#### 1. **Load Data**
   - Click the upload box or drag a CSV file
   - Expected format: Comma-separated values with headers
   - Last column is treated as the target/label
   - Example:
     ```csv
     feature1,feature2,feature3,target
     1.5,2.3,0.8,classA
     2.1,1.9,1.2,classB
     ```

#### 2. **Preview Data**
   - Automatically shows the first 10 rows
   - Displays total row count and feature count
   - Verify data loaded correctly

#### 3. **Set Train/Test Split**
   - Drag the slider to adjust the ratio
   - Recommended: 70–80% training, 20–30% testing
   - Visual indicators update instantly

#### 4. **Choose Algorithm**
   - Select from 4 classifiers (see Tech Stack)
   - Each has different speed/accuracy tradeoffs:
     - **Logistic Regression**: Best for beginners, fast
     - **Decision Tree**: Interpretable, handles non-linearity
     - **KNN**: Simple, no training required
     - **Random Forest**: Best accuracy for most datasets

#### 5. **Train Model**
   - Click the **"Train Model"** button
   - Backend processes data, trains model, evaluates on test set
   - Training typically completes in < 1 second for small datasets

#### 6. **View Results**
   - **Accuracy**: Overall classification correctness
   - **Precision**: Correctness of positive predictions
   - **Recall**: Coverage of actual positives
   - **F1 Score**: Harmonic mean of precision & recall
   - **Confusion Matrix**: Cell-by-cell prediction breakdown
     - Green cells = correct predictions
     - Yellow/Red cells = misclassifications

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Health Check
```
GET /api/health
```
**Response:**
```json
{
  "success": true,
  "message": "Backend is running",
  "data": {}
}
```

---

#### 2. Get Available Algorithms
```
GET /api/algorithms
```
**Response:**
```json
{
  "success": true,
  "message": "Algorithms retrieved",
  "data": [
    {
      "id": "logistic_regression",
      "name": "Logistic Regression",
      "description": "Fast, interpretable linear classifier"
    },
    ...
  ]
}
```

---

#### 3. Get Sample Data
```
GET /api/sample-data
```
**Response:**
```json
{
  "success": true,
  "message": "Sample data retrieved",
  "data": {
    "data": [...],
    "headers": ["sepal_length", "sepal_width", "petal_length", "petal_width", "species"],
    "description": "Iris Dataset - Simple classification example"
  }
}
```

---

#### 4. Train Model ⭐ (Main Endpoint)
```
POST /api/train
Content-Type: application/json
```

**Request Body:**
```json
{
  "data": [
    {"feature1": 1.5, "feature2": 2.3, "target": "classA"},
    {"feature1": 2.1, "feature2": 1.9, "target": "classB"},
    ...
  ],
  "headers": ["feature1", "feature2", "target"],
  "algorithm": "logistic_regression",
  "test_size": 0.2
}
```

**Response:**
```json
{
  "success": true,
  "message": "Model trained successfully",
  "data": {
    "accuracy": 0.95,
    "precision": 0.94,
    "recall": 0.95,
    "f1": 0.945,
    "confusion_matrix": [[28, 2], [1, 29]],
    "class_labels": ["classA", "classB"],
    "algorithm": "logistic_regression",
    "training_samples": 80,
    "testing_samples": 20
  }
}
```

---

## 📦 Deployment

### Deploy Frontend (Netlify / Vercel)

1. **Build the React app:**
   ```bash
   cd frontend
   npm run build
   ```
   Creates optimized `build/` folder

2. **Deploy to Netlify:**
   - Connect GitHub repo (or upload `build/` folder)
   - Set build command: `npm run build`
   - Set publish directory: `build`

3. **Configure API URL:**
   - In `frontend/src/components/ModelTraining.jsx`, update:
     ```javascript
     const response = await axios.post("https://your-backend-api.com/api/train", {...})
     ```

### Deploy Backend (Heroku / Railway / AWS)

#### Heroku (Free tier with limitations)
```bash
# Install Heroku CLI
heroku login
heroku create your-app-name
git push heroku main
```

#### Railway
- Connect GitHub repo
- Set Python version in `runtime.txt`: `python-3.9.16`
- Port automatically set to `5000`

#### AWS EC2
- Launch Ubuntu instance
- Install Python, pip, Git
- Clone repo and install dependencies
- Use `gunicorn` for production:
  ```bash
  pip install gunicorn
  gunicorn -w 4 -b 0.0.0.0:5000 app:app
  ```

---

## 🔮 Future Scope & Enhancements

### Phase 2: Advanced Features
- [ ] **Deep Learning Models**: TensorFlow.js integration (Neural Networks)
- [ ] **Hyperparameter Tuning**: Grid search UI for algorithm parameters
- [ ] **Cross-Validation**: K-fold validation with visualization
- [ ] **Feature Engineering**: Polynomial features, scaling options
- [ ] **Class Imbalance Handling**: SMOTE, class weights
- [ ] **Model Export**: Download trained models as `.pkl` files
- [ ] **Real-time Predictions**: Upload new data to get predictions
- [ ] **ROC Curve & AUC**: Advanced evaluation metrics visualization

### Phase 3: Production-Ready
- [ ] **User Authentication**: Save & load previous models
- [ ] **Database Integration**: PostgreSQL for model history
- [ ] **Batch Predictions**: CSV batch scoring
- [ ] **Model Comparison**: Side-by-side algorithm performance
- [ ] **Data Cleaning Automation**: Handle missing values, outliers
- [ ] **Multi-class Classification UI**: Better support for 3+ classes
- [ ] **Performance Monitoring**: Response time analytics
- [ ] **Unit Tests**: Jest (frontend), pytest (backend)

### Phase 4: Enterprise
- [ ] **Docker Containerization**: Standardized deployment
- [ ] **Kubernetes Orchestration**: Auto-scaling
- [ ] **CI/CD Pipeline**: GitHub Actions / GitLab CI
- [ ] **API Rate Limiting**: Prevent abuse
- [ ] **Audit Logging**: Track all model training events
- [ ] **GDPR Compliance**: Data privacy controls
- [ ] **Multi-language Support**: i18n localization
- [ ] **Mobile App**: React Native version

---

## 🐛 Troubleshooting

### Frontend Issues

#### Problem: "Cannot GET /"
- **Cause**: Frontend not running
- **Solution**: `cd frontend && npm start`

#### Problem: "Failed to fetch from backend"
- **Cause**: Backend not running or CORS issue
- **Solution**: 
  1. Check backend is running: `python app.py`
  2. Verify backend URL in `ModelTraining.jsx`
  3. Ensure CORS is enabled in Flask (it is by default)

#### Problem: Tailwind styles not showing
- **Cause**: Tailwind not compiled
- **Solution**: `npm install` (installs Tailwind dev dependencies)

### Backend Issues

#### Problem: "ModuleNotFoundError: No module named 'sklearn'"
- **Cause**: Dependencies not installed
- **Solution**: `pip install -r requirements.txt`

#### Problem: "Port 5000 already in use"
- **Cause**: Another process using port 5000
- **Solution**: 
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # macOS/Linux
  lsof -i :5000
  kill -9 <PID>
  ```

#### Problem: "Confusion Matrix is NaN"
- **Cause**: Model not trained or invalid data
- **Solution**: Ensure data has at least 2 rows and proper features

### Data Issues

#### Problem: "CSV parsing error"
- **Solution**: Verify CSV format:
  - Headers on first row (no empty rows)
  - Consistent column count
  - No special characters in header names
  - UTF-8 encoding

#### Problem: "Only 1 class found in data"
- **Solution**: Classification requires at least 2 classes. Check target column.

---

## 🤝 Contributing

Contributions welcome! To contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

**Guidelines:**
- Follow PEP 8 (Python) and ESLint (JavaScript) standards
- Add tests for new features
- Update README for changes
- Keep commits atomic and well-described

---

## 📄 License

This project is licensed under the **MIT License** — see the LICENSE file for details.

You are free to use, modify, and distribute this code for personal or commercial purposes.

---

## 📞 Support & Contact

- **Issues**: Open an issue on GitHub
- **Email**: [Your Email Here]
- **Documentation**: See inline code comments
- **Example Data**: `backend/data/iris_sample.csv`

---

## 🎓 Learning Resources

Deepen your understanding of the technologies used:

- **Scikit-Learn**: https://scikit-learn.org/stable/documentation.html
- **Flask**: https://flask.palletsprojects.com/
- **React**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Machine Learning**: https://www.coursera.org/learn/machine-learning
- **Classification Metrics**: https://scikit-learn.org/stable/modules/model_evaluation.html

---

## 🏆 Project Showcase

Perfect for:
- ✅ AI Internship portfolios
- ✅ Machine learning interviews
- ✅ Full-stack development demonstrations
- ✅ Educational machine learning courses
- ✅ GitHub profile projects

---

**Happy Learning! 🚀**

*Built with ❤️ for the AI Internship Program*

---

### Quick Reference: Common Commands

```bash
# Backend
cd backend && python -m venv venv && venv\Scripts\activate && pip install -r requirements.txt && python app.py

# Frontend
cd frontend && npm install && npm start

# Test API
curl http://localhost:5000/api/health

# Build for production
npm run build
```

---

**Last Updated**: 2024
**Version**: 1.0.0
**Status**: ✅ Production Ready
