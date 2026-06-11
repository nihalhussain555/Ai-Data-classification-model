# Quick Reference Card

**AI Data Classification Web Application** — Internship Project  
**Status**: ✅ Complete | **Version**: 1.0.0

---

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies

```bash
# Backend
cd backend
pip install -r requirements.txt

# Frontend
cd frontend
npm install
```

### Step 2: Start Backend

```bash
cd backend
python app.py
```
✅ Runs on `http://localhost:5000`

### Step 3: Start Frontend

```bash
cd frontend
npm start
```
✅ Runs on `http://localhost:3000`

---

## 📋 Main Files Overview

| File | Purpose | Lines |
|------|---------|-------|
| **Frontend** | | |
| `App.js` | Main React component | 85 |
| `Hero.jsx` | Dashboard & metrics | 150 |
| `DataUpload.jsx` | CSV upload | 100 |
| `DataPreview.jsx` | Data table | 50 |
| `DataSplit.jsx` | Train/test slider | 90 |
| `ModelTraining.jsx` | Training interface | 140 |
| `ConfusionMatrix.jsx` | Results display | 80 |
| **Backend** | | |
| `app.py` | Flask server | 180 |
| `models.py` | ML implementations | 160 |
| `utils.py` | Helper functions | 90 |
| **Docs** | | |
| `README.md` | Full documentation | ~500 |
| `DEVELOPMENT_GUIDE.md` | Dev reference | ~400 |
| `API_EXAMPLES.md` | Integration guide | ~200 |
| `SETUP.md` | Configuration | ~150 |

---

## 🎯 Features at a Glance

```
┌─────────────────────────────────────────────┐
│  1️⃣  Upload CSV   → Load & Preview Data    │
│  2️⃣  Set Split    → Choose 70/30 or 80/20 │
│  3️⃣  Pick Model   → Select Algorithm      │
│  4️⃣  Train        → Click Button          │
│  5️⃣  View Results → Accuracy + Matrix     │
└─────────────────────────────────────────────┘
```

---

## 🧠 Algorithms Available

| Algorithm | Speed | Accuracy | Best For |
|-----------|-------|----------|----------|
| Logistic Regression | ⚡⚡⚡ | ⭐⭐⭐ | Linear problems |
| Decision Tree | ⚡⚡ | ⭐⭐⭐ | Interpretability |
| KNN | ⚡ | ⭐⭐⭐ | Simple patterns |
| Random Forest | ⚡⚡ | ⭐⭐⭐⭐ | Best overall |

---

## 📊 Metrics Calculated

- **Accuracy** → Overall correctness
- **Precision** → Positive prediction quality
- **Recall** → Coverage of actual positives
- **F1 Score** → Balance of precision & recall
- **Confusion Matrix** → Detailed error breakdown

---

## 🔌 API Quick Reference

```bash
# Health Check
curl http://localhost:5000/api/health

# List Algorithms
curl http://localhost:5000/api/algorithms

# Get Sample Data
curl http://localhost:5000/api/sample-data

# Train Model
curl -X POST http://localhost:5000/api/train \
  -H "Content-Type: application/json" \
  -d '{
    "data": [...],
    "headers": [...],
    "algorithm": "logistic_regression",
    "test_size": 0.2
  }'
```

---

## 📁 Expected Directory Structure

After running `npm install` and `pip install`:

```
frontend/
├── node_modules/          ← npm packages
├── src/                   ← React code
├── public/                ← Static files
└── package.json

backend/
├── venv/                  ← Python environment
├── *.py                   ← Python files
├── data/                  ← Sample data
└── requirements.txt
```

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| "Port 5000 in use" | Kill process: `lsof -i :5000` \| `kill -9 <PID>` |
| "Cannot find module" | Run: `npm install` or `pip install -r requirements.txt` |
| "CORS error" | Ensure backend is running on port 5000 |
| "CSV error" | Check: headers present, no empty rows, UTF-8 encoding |
| "Blank page" | Check browser console (F12) for errors |

---

## 📈 Tech Stack Simplified

```
Frontend:  HTML5 → React → Tailwind CSS → Browser ✓
Backend:   Python → Flask → Scikit-Learn → Database ✓
Link:      Axios (HTTP calls) ✓
Styling:   Tailwind Utilities ✓
```

---

## ⚙️ Configuration

### Backend Port
Edit `app.py` line ~165:
```python
app.run(debug=True, host='0.0.0.0', port=5000)  # Change 5000 here
```

### Frontend API URL
Edit `frontend/src/components/ModelTraining.jsx` line ~40:
```javascript
const response = await axios.post("http://localhost:5000/api/train", ...)
```

### Tailwind Theme
Edit `frontend/tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: "#3b82f6",  // Change primary color
    }
  }
}
```

---

## 📚 Documentation Map

- **New User?** → Start with `README.md`
- **Setup Help?** → See `SETUP.md`
- **Integration?** → Check `API_EXAMPLES.md`
- **Development?** → Read `DEVELOPMENT_GUIDE.md`
- **All Done?** → See `PROJECT_COMPLETION.md`

---

## ✅ Pre-Deployment Checklist

- [ ] Both backend and frontend run without errors
- [ ] Can upload CSV and view data
- [ ] Train/test split slider works
- [ ] Model training completes
- [ ] Confusion matrix displays
- [ ] All metrics show correct values
- [ ] No console errors (F12)
- [ ] Responsive on mobile & desktop

---

## 🎓 What You've Built

✅ **Full-Stack ML Application**
- React frontend with real-time state management
- Flask backend with scikit-learn integration
- CSV data processing pipeline
- 4 classification algorithms
- Complete model evaluation

✅ **Production-Ready Code**
- Error handling everywhere
- Input validation
- CORS configured
- Modular architecture
- Comprehensive documentation

✅ **Professional Documentation**
- Installation guide
- API reference
- Development guide
- Setup instructions
- Troubleshooting tips

---

## 🎯 Next Steps

1. ✅ **Run It** → See the app work
2. ✅ **Explore It** → Upload different CSVs
3. ✅ **Understand It** → Read DEVELOPMENT_GUIDE.md
4. ✅ **Extend It** → Add new features
5. ✅ **Deploy It** → Push to production

---

## 💡 Extension Ideas

**Easy** (< 1 hour)
- Export results as CSV
- Add more sample datasets
- Change color theme
- Add data statistics

**Medium** (2-4 hours)
- Hyperparameter tuning UI
- Model comparison chart
- Batch predictions
- Feature importance

**Advanced** (4+ hours)
- Deep learning models
- Real-time predictions
- User authentication
- Database integration

---

## 📞 Quick Links

- **Scikit-Learn Docs**: https://scikit-learn.org/
- **Flask Guide**: https://flask.palletsprojects.com/
- **React Hooks**: https://react.dev/reference/react/hooks
- **Tailwind**: https://tailwindcss.com/
- **Pandas**: https://pandas.pydata.org/

---

## 💻 System Requirements

**Minimum**
- Python 3.8+
- Node.js 14+
- 2 GB RAM

**Recommended**
- Python 3.10+
- Node.js 18+
- 4 GB RAM

---

## 🎉 You're Ready!

Everything is set up and ready to go. Just run:

```bash
# Windows
start-dev.bat

# macOS/Linux
bash start-dev.sh

# Or manually start both:
python backend/app.py          # Terminal 1
npm start --prefix frontend    # Terminal 2
```

Then open http://localhost:3000 in your browser!

---

**Questions?** See the documentation files or review the code comments.

**Issues?** Check SETUP.md Troubleshooting section.

**Ready to extend?** Check DEVELOPMENT_GUIDE.md for architecture.

---

**Happy Coding! 🚀**

*Last Updated: 2024 | Version: 1.0.0 | Status: Production Ready*
