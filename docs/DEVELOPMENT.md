# 🧑‍💻 Development Guide – PhishGuard AI

Welcome to the PhishGuard AI development documentation. This guide details setup commands, code standards, test configurations, and issue management guidelines.

---

## 🛠️ Prerequisites
Ensure the following tools are installed:
- Python 3.11 or later
- Node.js 18.x or later
- npm 9.x or later
- Git

---

## ⚙️ Development Environment Setup

### 1. Initialize Git Repository
Clone the repository:
```bash
git clone https://github.com/SUBRAHMANYA2726/phishguard-ai.git
cd phishguard-ai
```

### 2. Python Backend Setup
Initialize virtual environment and install project packages:
```bash
# Create virtual env
python -m venv venv

# Activate (Windows)
venv\Scripts\activate
# Activate (macOS/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
pip install pytest pytest-cov black flake8 isort
```

Run initial model training to serialize weight matrices:
```bash
python backend/phishing_detector.py
```

### 3. Node.js Frontend Setup
Install npm packages:
```bash
npm install
```

---

## 🚀 Running Local Servers

### Start Flask Server
In terminal 1:
```bash
python backend/app.py
```
*Port: `http://127.0.0.1:5000`*

### Start React Dashboard
In terminal 2:
```bash
npm run dev
```
*Port: `http://localhost:3000` (auto-proxies `/api` to 5000)*

---

## 🧪 Testing and Coverage

### Python Unit Tests
We use `unittest` for the backend testing suite.

Run tests:
```bash
python backend/test_model.py
```

Run tests with details & coverage:
```bash
pytest backend/test_model.py -v --cov=backend --cov-report=term-missing
```

---

## 💅 Code Style and Formatters

Developers must execute lint formatters prior to submitting pull requests.

### Python Backend
We enforce Black style, isort imports, and flake8 standards.

```bash
# Auto-format imports
isort backend/

# Auto-format code
black backend/ --line-length=100

# Scan style errors
flake8 backend/ --max-line-length=100 --ignore=E302,W503,E501
```

### React Frontend
We use ESLint and Prettier.

```bash
# Formatting
npm run format

# Code analysis checks
npm run lint
```

---

## 📌 Branch and Commit Conventions

We follow Conventional Commits standard. Commits should use:
- `feat(ui): add risk rating dial`
- `fix(model): fix IP domain check boundary`
- `docs(readme): add deploy steps`

Ensure you create feature branches prefixed with:
- `feat/feature-name`
- `fix/bug-name`
- `docs/doc-update-name`
