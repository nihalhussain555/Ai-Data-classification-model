# Project Configuration & Environment Setup

## Environment Variables (Optional)

Create a `.env` file in the `backend/` directory for configuration:

```
FLASK_ENV=development
FLASK_DEBUG=1
FLASK_PORT=5000
CORS_ORIGINS=http://localhost:3000
```

## System Requirements

### Minimum
- Python 3.8+
- Node.js 14+
- 2 GB RAM
- 500 MB disk space

### Recommended
- Python 3.10+
- Node.js 18+
- 4 GB RAM
- 1 GB disk space

## Verified Compatibility

### Tested On
- ✅ Windows 10/11 (x64)
- ✅ macOS 12+ (Intel & Apple Silicon)
- ✅ Ubuntu 20.04 LTS (x64)

### Browser Support
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Common Configuration Issues

### Python Version Mismatch
```bash
# Check Python version
python --version

# If you have multiple Python versions
python3 --version
# Use python3 instead of python if needed
```

### npm vs yarn
```bash
# Both are supported. Choose one:
npm install       # Uses npm
# or
yarn install      # Uses yarn

# Stick with your choice throughout the project
```

### Virtual Environment Issues (Windows)
If `venv\Scripts\activate` doesn't work:

```bash
# Try PowerShell:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
venv\Scripts\Activate.ps1

# Or use python -m venv directly
python -m pip install -r requirements.txt
```

## Performance Tuning

### For Large Datasets (>10,000 rows)
1. Increase test_size to 0.3 (70-30 split)
2. Use Random Forest algorithm
3. Consider pagination in data preview

### For Slow Responses
1. Check Python version (3.10+ recommended)
2. Close other applications
3. Verify backend logs for errors

## Development Workflow

### Backend Development
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
python -m flask run
```

### Frontend Development
```bash
cd frontend
npm start
```

### Running Tests (Future)
```bash
# Backend
cd backend
pytest

# Frontend
cd frontend
npm test
```

## Production Deployment Checklist

- [ ] Set `FLASK_DEBUG=0` in backend
- [ ] Use production-grade WSGI server (gunicorn)
- [ ] Enable HTTPS/SSL certificates
- [ ] Configure CORS for specific domains only
- [ ] Set up error logging and monitoring
- [ ] Run `npm run build` for optimized frontend
- [ ] Use environment variables for secrets
- [ ] Set up database backups (if added)
- [ ] Configure automated testing (CI/CD)
- [ ] Monitor API rate limits and performance

---

**For detailed instructions, see README.md**
