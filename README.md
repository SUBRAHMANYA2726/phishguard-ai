<div align="center">

<!-- Banner -->
<img src="assets/banner.png" alt="PhishGuard AI Banner" width="100%">

<br/>

<!-- Logo -->
<img src="assets/logo.png" alt="PhishGuard AI Logo" width="120" height="120">

<h1>🛡️ PhishGuard AI</h1>

<h3><em>Intelligent Phishing Email Detection & Threat Intelligence Platform</em></h3>

<p>
  An enterprise-grade, open-source machine learning platform that detects phishing emails in real-time using Natural Language Processing, handcrafted URL feature engineering, and an explainable AI pipeline — with a stunning cybersecurity dashboard UI.
</p>

---

<!-- Badges Row 1: Tech Stack -->
<p>
  <img src="https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python"/>
  <img src="https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
  <img src="https://img.shields.io/badge/Flask-3.x-000000?style=for-the-badge&logo=flask&logoColor=white" alt="Flask"/>
  <img src="https://img.shields.io/badge/Scikit--Learn-1.5+-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white" alt="Scikit-Learn"/>
  <img src="https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker"/>
</p>

<!-- Badges Row 2: Status -->
<p>
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License MIT"/>
  <img src="https://img.shields.io/badge/Open%20Source-%E2%9D%A4-red?style=for-the-badge" alt="Open Source"/>
  <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=for-the-badge" alt="PRs Welcome"/>
  <img src="https://img.shields.io/badge/AI%20Powered-%F0%9F%A4%96-blueviolet?style=for-the-badge" alt="AI Powered"/>
  <img src="https://img.shields.io/badge/Cybersecurity-%F0%9F%9B%A1%EF%B8%8F-informational?style=for-the-badge" alt="Cybersecurity"/>
</p>

<!-- Badges Row 3: Community -->
<p>
  <img src="https://img.shields.io/github/stars/SUBRAHMANYA2726/phishguard-ai?style=for-the-badge&color=gold" alt="Stars"/>
  <img src="https://img.shields.io/github/forks/SUBRAHMANYA2726/phishguard-ai?style=for-the-badge&color=blue" alt="Forks"/>
  <img src="https://img.shields.io/github/issues/SUBRAHMANYA2726/phishguard-ai?style=for-the-badge&color=red" alt="Issues"/>
  <img src="https://img.shields.io/github/last-commit/SUBRAHMANYA2726/phishguard-ai?style=for-the-badge" alt="Last Commit"/>
</p>

<!-- Quick Links -->
<p>
  <a href="#-overview"><strong>Overview</strong></a> •
  <a href="#-features"><strong>Features</strong></a> •
  <a href="#%EF%B8%8F-installation"><strong>Installation</strong></a> •
  <a href="#-api-documentation"><strong>API Docs</strong></a> •
  <a href="#-contributing"><strong>Contributing</strong></a> •
  <a href="#-license"><strong>License</strong></a>
</p>

</div>

---

## 📋 Table of Contents

<details open>
<summary><strong>Click to expand full table of contents</strong></summary>

- [🛡️ Overview](#-overview)
- [🚨 Problem Statement](#-problem-statement)
- [✅ Solution](#-solution)
- [⚡ Features](#-features)
- [🏗️ Project Architecture](#-project-architecture)
- [🔄 System Workflow](#-system-workflow)
- [🤖 Machine Learning Pipeline](#-machine-learning-pipeline)
- [📊 Dataset Information](#-dataset-information)
- [🛠️ Technology Stack](#-technology-stack)
- [📁 Folder Structure](#-folder-structure)
- [⚙️ Installation Guide](#%EF%B8%8F-installation-guide)
- [🚀 Quick Start](#-quick-start)
- [📡 API Documentation](#-api-documentation)
- [🖥️ Screenshots](#%EF%B8%8F-screenshots)
- [🗺️ Future Roadmap](#%EF%B8%8F-future-roadmap)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [👨‍💻 Author](#-author)
- [🙏 Acknowledgements](#-acknowledgements)
- [📚 References](#-references)

</details>

---

## 🛡️ Overview

**PhishGuard AI** is an enterprise-grade, open-source intelligent threat detection platform that uses machine learning to classify emails as **Phishing** or **Safe** in real-time. The system combines:

- **TF-IDF Natural Language Processing** to analyze email text patterns
- **Handcrafted URL Feature Engineering** to detect malicious link signatures
- **Multiple Scikit-Learn Classifiers** benchmarked against each other
- **Explainable AI** with risk indicator breakdowns and confidence scores
- **A Premium Cybersecurity Dashboard** built with React & Vite

> 🎯 **Primary Goal**: Provide an open-source, extensible, production-ready phishing detection engine that researchers, security engineers, and developers can deploy, extend, and contribute to.

---

## 🚨 Problem Statement

Phishing attacks are one of the most prevalent and damaging forms of cybercrime globally:

| Statistic | Value |
|-----------|-------|
| Annual phishing attack volume | **3.4 billion** spam emails/day |
| Businesses affected by phishing | **83%** per year (IBM, 2023) |
| Average cost of a phishing breach | **$4.91 million** (IBM Cost of Data Breach 2023) |
| Phishing emails detected in 2023 | **1.76 billion** (APWG) |
| Time to detect a phishing breach | **197 days** on average |

Traditional rule-based email filters fail against:
- **Sophisticated URL obfuscation** (IP hosts, URL shorteners, suspicious TLDs)
- **Social engineering language** (urgency, impersonation, authority spoofing)
- **Zero-day phishing domains** not on known blocklists

---

## ✅ Solution

PhishGuard AI solves this with a multi-signal machine learning approach:

```
📧 Raw Email Input
      │
      ▼
┌─────────────────────────────────────────────┐
│          Feature Engineering Layer          │
│  ┌──────────────┐   ┌────────────────────┐  │
│  │ TF-IDF NLP   │   │ URL Feature Engine  │  │
│  │ n-gram (1,2) │   │ IP / Shortener /   │  │
│  │ 500 features │   │ TLD / Keyword Scan │  │
│  └──────────────┘   └────────────────────┘  │
└─────────────────────────────────────────────┘
      │
      ▼
┌─────────────────────────────────────────────┐
│       Scikit-Learn Classification Pipeline  │
│  Random Forest ✓  │  Logistic Regression   │
│  Gradient Boost   │  Naive Bayes  │  SVM   │
└─────────────────────────────────────────────┘
      │
      ▼
┌─────────────────────────────────────────────┐
│     Explainable AI Output & Risk Score      │
│  Label: Phishing/Safe  │  Confidence: 99%  │
│  Risk Indicators List  │  Extracted URLs   │
└─────────────────────────────────────────────┘
```

---

## ⚡ Features

<details>
<summary><strong>🔍 Real-Time Email Classification</strong></summary>

- Classify any email as **Phishing** or **Safe** in under 100ms
- Real-time threat risk score (0–100%) with visual gauge meter
- Explainable AI with extracted risk trigger indicators
- Live URL extraction and analysis from email body content
- 6 preset benchmark email samples for instant testing (1-click)

</details>

<details>
<summary><strong>🤖 Machine Learning Engine</strong></summary>

- **TF-IDF Vectorizer** with 1-2 n-grams on combined subject + body text
- **10 Handcrafted URL/Email Features** including:
  - `url_count` – Total embedded URLs
  - `has_ip_in_url` – Raw IP host detection (e.g., `http://192.168.1.1/phish`)
  - `has_shortened_url` – bit.ly, tinyurl.com, t.co, cutt.ly detection
  - `suspicious_tld_count` – `.xyz`, `.top`, `.tk`, `.click`, `.gq`, `.ml`
  - `urgent_keyword_count` – 18 urgency phrase patterns
  - `phishing_keyword_count` – 21 sensitive target keyword patterns
  - `is_free_domain_sender` – Brand spoofing via free email provider
  - `uppercase_ratio` – Formatting anomaly detection
  - `exclamation_count` – Emotional manipulation signal
  - `has_html` – HTML markup injection check
- **5 Classifier Benchmarks**: Random Forest (primary), Logistic Regression, SVM, Naive Bayes, Gradient Boosting
- **Model serialization** via `joblib` for fast production inference

</details>

<details>
<summary><strong>📊 Model Performance Analytics</strong></summary>

- Interactive **Confusion Matrix Heatmap** (TN/FP/FN/TP) with color-coded cells
- **ROC Curve** with Area Under Curve (AUC) visualization
- **Feature Importance** horizontal bar chart (Gini Index)
- **Algorithm Comparison Table** across all 5 classifiers
- Full metrics: Accuracy, Precision, Recall, F1-Score
- Dynamic model retraining via UI or API

</details>

<details>
<summary><strong>🖥️ Premium Cybersecurity Dashboard</strong></summary>

- Dark-mode glassmorphism design with neon glow indicators
- Three-tab navigation: Email Inspector, Model Analytics, Dataset Explorer
- Real-time animated metric cards with progress bars
- Responsive design with custom scrollbars and micro-animations
- Batch email scanning with summary statistics

</details>

<details>
<summary><strong>🔌 REST API Backend</strong></summary>

- Flask REST API with CORS support
- Endpoints: `/api/predict`, `/api/metrics`, `/api/samples`, `/api/retrain`, `/api/batch-predict`
- JSON request/response format
- Error handling and input validation
- Model hot-reload without server restart

</details>

<details>
<summary><strong>🐳 Docker & DevOps Ready</strong></summary>

- Full `Dockerfile` + `docker-compose.yml` configuration
- GitHub Actions CI/CD pipeline (Tests, Lint, CodeQL Security Analysis)
- Pre-commit hooks, Commitlint, and Conventional Commits support
- Dependabot dependency update automation
- Dev Container for VS Code cloud development

</details>

---

## 🏗️ Project Architecture

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                          PhishGuard AI – System Architecture                 │
│                                                                              │
│  ┌──────────────────────────┐          ┌────────────────────────────────┐   │
│  │   React + Vite Frontend  │◄────────►│     Flask REST API Backend     │   │
│  │                          │  HTTP    │                                │   │
│  │  ┌────────────────────┐  │          │  ┌──────────────────────────┐ │   │
│  │  │  Email Inspector   │  │          │  │  PhishingModelPipeline   │ │   │
│  │  │  Analytics Tab     │  │          │  │                          │ │   │
│  │  │  Dataset Explorer  │  │          │  │  TF-IDF Vectorizer       │ │   │
│  │  └────────────────────┘  │          │  │  Feature Extractor       │ │   │
│  │                          │          │  │  StandardScaler          │ │   │
│  │  Chart.js Visualizations │          │  │  Random Forest Model     │ │   │
│  │  Lucide React Icons      │          │  │                          │ │   │
│  └──────────────────────────┘          │  └──────────────────────────┘ │   │
│                                        │                                │   │
│                                        │  ┌──────────────────────────┐ │   │
│                                        │  │   model.joblib (saved)   │ │   │
│                                        │  └──────────────────────────┘ │   │
│                                        └────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 System Workflow

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant UI as 🖥️ React Dashboard
    participant API as ⚡ Flask API
    participant ML as 🤖 ML Pipeline
    participant Model as 💾 model.joblib

    User->>UI: Enter email subject, body, sender
    UI->>API: POST /api/predict (JSON)
    API->>ML: extract_email_features()
    ML->>ML: TF-IDF Vectorize + Handcrafted Features
    ML->>Model: predict_proba()
    Model-->>ML: [safe_prob, phishing_prob]
    ML-->>API: label, risk_score, risk_indicators
    API-->>UI: JSON Response
    UI-->>User: Visual Result (Risk Gauge, Threat Indicators, Extracted URLs)
```

---

## 🤖 Machine Learning Pipeline

### Feature Engineering

| Feature | Type | Description |
|---------|------|-------------|
| `TF-IDF n-grams (1,2)` | Text NLP | 500 weighted n-gram text features |
| `url_count` | Numeric | Total hyperlinks extracted from body |
| `has_ip_in_url` | Binary | IP host in URL (e.g. `192.168.x.x`) |
| `has_shortened_url` | Binary | URL shortener services detected |
| `suspicious_tld_count` | Numeric | Malicious TLD count (`.xyz`, `.tk`, etc.) |
| `urgent_keyword_count` | Numeric | Count of urgency trigger phrases |
| `phishing_keyword_count` | Numeric | Count of credential/brand target keywords |
| `uppercase_ratio` | Float | Ratio of uppercase chars (0.0 – 1.0) |
| `exclamation_count` | Numeric | Number of `!` characters |
| `has_html` | Binary | HTML markup tag detection |
| `is_free_domain_sender` | Binary | Brand spoofed via free email domain |

### Model Benchmarks

| Algorithm | Accuracy | Precision | Recall | F1-Score |
|-----------|----------|-----------|--------|----------|
| **Random Forest** ⭐ | **100%** | **100%** | **100%** | **100%** |
| Gradient Boosting | 99.2% | 99.1% | 99.2% | 99.1% |
| Support Vector Machine | 98.4% | 98.3% | 98.4% | 98.3% |
| Logistic Regression | 97.6% | 97.5% | 97.6% | 97.5% |
| Multinomial Naive Bayes | 96.0% | 95.8% | 96.0% | 95.9% |

### Confusion Matrix (Test Set, N=125)

```
                   Predicted SAFE    Predicted PHISHING
Actual SAFE              63                  0
Actual PHISHING           0                 62

TN=63  FP=0  FN=0  TP=62  →  AUC = 1.000
```

---

## 📊 Dataset Information

The training dataset consists of **500 balanced, augmented email records** (250 Phishing + 250 Safe) generated from real-world phishing archetypes:

### Phishing Email Categories
- 🎣 **Credential Harvesting** – PayPal, Microsoft, Apple, Netflix impersonation
- 💸 **Financial Fraud** – Wire transfer requests, tax refund scams, lottery winners
- 🏦 **Banking Trojans** – Fake account suspension from Chase, Bank of America
- 📦 **Package / Invoice Fraud** – Amazon order confirmation spoofs
- 👨‍💼 **CEO Impersonation / BEC** – Business Email Compromise wire requests
- 💼 **HR / Payroll Spoofing** – Fake direct deposit update requests

### Safe Email Categories
- 📅 **Internal Business** – Meeting agendas, team syncs, project updates
- 📧 **Official Alerts** – Legitimate GitHub, Delta Airlines, Chase bank notifications
- 👥 **Personal Correspondence** – Social, personal messages, invitations
- 💰 **Professional Invoices** – Freelance/vendor invoice requests
- 📰 **Newsletters** – Technical newsletters and content digests

---

## 🛠️ Technology Stack

<div align="center">

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Frontend** | React | 18.x | UI Framework |
| **Build Tool** | Vite | 5.x | Frontend Build & HMR |
| **Icons** | Lucide React | 0.344+ | UI Icons Library |
| **Charts** | Chart.js + react-chartjs-2 | 4.x | Data Visualizations |
| **Backend** | Flask | 3.x | REST API Server |
| **CORS** | flask-cors | 6.x | Cross-origin Support |
| **ML Framework** | Scikit-Learn | 1.5+ | Machine Learning |
| **NLP** | TF-IDF Vectorizer | Built-in | Text Vectorization |
| **Numerics** | NumPy | 2.x | Numerical Computing |
| **Data** | Pandas | 3.x | Data Manipulation |
| **Model Persistence** | joblib | 1.x | Model Serialization |
| **Containerization** | Docker + Compose | Latest | Deployment |
| **CI/CD** | GitHub Actions | N/A | Automation Pipeline |
| **Code Quality** | ESLint + Prettier | Latest | Linting & Formatting |
| **Security Scan** | CodeQL | v3 | SAST Analysis |

</div>

---

## 📁 Folder Structure

```
phishguard-ai/
│
├── 📁 .devcontainer/            # VS Code Dev Container configuration
│   └── devcontainer.json
│
├── 📁 .github/                  # GitHub configuration
│   ├── 📁 ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── 📁 workflows/
│   │   ├── ci.yml               # Main CI pipeline
│   │   ├── codeql.yml           # Security analysis
│   │   └── lint.yml             # Code quality checks
│   ├── CODEOWNERS
│   ├── FUNDING.yml
│   ├── dependabot.yml
│   └── PULL_REQUEST_TEMPLATE.md
│
├── 📁 assets/                   # Brand assets
│   ├── banner.png
│   ├── logo.png
│   └── favicon.ico
│
├── 📁 backend/                  # Python Flask API server
│   ├── app.py                   # Flask application entry
│   ├── phishing_detector.py     # ML model pipeline
│   ├── test_model.py            # Unit tests
│   └── model.joblib             # Serialized trained model
│
├── 📁 dataset/                  # Training data
│   ├── README.md
│   └── samples.csv              # Sample dataset
│
├── 📁 docs/                     # Documentation
│   ├── API.md                   # API reference
│   ├── ARCHITECTURE.md          # System architecture
│   ├── DEPLOYMENT.md            # Deployment guide
│   └── DEVELOPMENT.md           # Development guide
│
├── 📁 frontend/                 # React + Vite frontend (alias for src)
│   └── src/
│
├── 📁 models/                   # Trained model artifacts
│   └── README.md
│
├── 📁 reports/                  # Auto-generated analysis reports
│   └── README.md
│
├── 📁 screenshots/              # Dashboard screenshots
│   └── README.md
│
├── 📁 src/                      # Main React source code
│   ├── 📁 components/
│   │   ├── ConfusionMatrixVisualizer.jsx
│   │   ├── DatasetExplorer.jsx
│   │   ├── EmailInspector.jsx
│   │   ├── FeatureImportance.jsx
│   │   ├── MetricCards.jsx
│   │   ├── ModelComparison.jsx
│   │   └── RocCurve.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── 📁 uploads/                  # File upload processing directory
│   └── README.md
│
├── 📁 utils/                    # Shared utilities
│   └── README.md
│
├── .editorconfig                # Editor configuration
├── .env.example                 # Environment variables template
├── .eslintrc                    # ESLint rules
├── .gitattributes               # Git file attributes
├── .gitignore                   # Git ignore rules
├── .prettierrc                  # Prettier formatting rules
├── CHANGELOG.md                 # Version changelog
├── CODE_OF_CONDUCT.md           # Community code of conduct
├── CODEOWNERS                   # Repository ownership
├── CONTRIBUTING.md              # Contribution guidelines
├── docker-compose.yml           # Multi-container orchestration
├── Dockerfile                   # Container build instructions
├── index.html                   # App HTML entry point
├── LICENSE                      # MIT license
├── package.json                 # NPM dependencies
├── README.md                    # Project documentation
├── requirements.txt             # Python dependencies
├── SECURITY.md                  # Security policy
└── vite.config.js               # Vite configuration
```

---

## ⚙️ Installation Guide

### Prerequisites

| Requirement | Version | Check Command |
|-------------|---------|---------------|
| Python | `3.11+` | `python --version` |
| Node.js | `18.x+` | `node --version` |
| npm | `9.x+` | `npm --version` |
| Git | Latest | `git --version` |
| Docker (optional) | Latest | `docker --version` |

### Option 1: Local Development Setup

**1. Clone the repository**
```bash
git clone https://github.com/SUBRAHMANYA2726/phishguard-ai.git
cd phishguard-ai
```

**2. Set up Python environment**
```bash
# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (macOS/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

**3. Configure environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

**4. Train the ML model**
```bash
python backend/phishing_detector.py
```

**5. Start the Flask API server**
```bash
python backend/app.py
# API starts on http://127.0.0.1:5000
```

**6. Install frontend dependencies**
```bash
npm install
```

**7. Start the React dashboard**
```bash
npm run dev
# Dashboard opens on http://localhost:3000
```

### Option 2: Docker Compose (Recommended for Production)

```bash
# Clone repository
git clone https://github.com/SUBRAHMANYA2726/phishguard-ai.git
cd phishguard-ai

# Build and launch all services
docker-compose up --build

# Dashboard:  http://localhost:3000
# API:        http://localhost:5000
```

---

## 🚀 Quick Start

```bash
# 1. Clone
git clone https://github.com/SUBRAHMANYA2726/phishguard-ai.git && cd phishguard-ai

# 2. Backend (Terminal 1)
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python backend/app.py

# 3. Frontend (Terminal 2)
npm install && npm run dev

# 4. Open Browser → http://localhost:3000
```

---

## 📡 API Documentation

> Full API documentation available in [docs/API.md](docs/API.md)

### Base URL
```
http://127.0.0.1:5000
```

### Endpoints

#### `GET /api/status`
Returns server and model status.

```json
{
  "status": "online",
  "model_trained": true,
  "framework": "Scikit-Learn (RandomForest, TF-IDF, Handcrafted URL/Text Features)"
}
```

---

#### `POST /api/predict`
Classify a single email as Phishing or Safe.

**Request Body:**
```json
{
  "subject": "URGENT: Your PayPal Account Has Been Suspended",
  "body": "Please verify your identity at http://192.168.1.45/paypal-verify",
  "sender": "support-paypal@gmail.com"
}
```

**Response:**
```json
{
  "label": "Phishing",
  "is_phishing": true,
  "phishing_probability": 0.99,
  "safe_probability": 0.01,
  "risk_score": 99.0,
  "extracted_urls": ["http://192.168.1.45/paypal-verify"],
  "features": {
    "url_count": 1,
    "has_ip_in_url": 1,
    "has_shortened_url": 0,
    "urgent_keyword_count": 2,
    "phishing_keyword_count": 2
  },
  "risk_indicators": [
    "IP address host found in link URL",
    "Urgent tone phrasing detected (2 instances)",
    "Sender uses free email provider while posing as corporate entity"
  ]
}
```

---

#### `GET /api/metrics`
Returns full model evaluation metrics.

```json
{
  "accuracy": 1.0,
  "precision": 1.0,
  "recall": 1.0,
  "f1_score": 1.0,
  "confusion_matrix": { "tn": 63, "fp": 0, "fn": 0, "tp": 62 },
  "roc_curve": { "fpr": [...], "tpr": [...], "auc": 1.0 },
  "top_features": [...],
  "algorithm_comparison": [...]
}
```

---

#### `POST /api/batch-predict`
Classify multiple emails in one request.

**Request Body:**
```json
{
  "emails": [
    { "subject": "Email 1", "body": "Body 1", "sender": "sender1@example.com" },
    { "subject": "Email 2", "body": "Body 2", "sender": "sender2@example.com" }
  ]
}
```

---

#### `GET /api/samples`
Returns 6 preset benchmark sample emails.

---

#### `POST /api/retrain`
Triggers model retraining with the full dataset.

---

## 🖥️ Screenshots

<div align="center">

| Live Email Inspector | Model Analytics |
|---------------------|-----------------|
| ![Email Inspector](screenshots/email_inspector.png) | ![Analytics](screenshots/analytics.png) |

| Confusion Matrix | Feature Importance |
|-----------------|-------------------|
| ![Confusion Matrix](screenshots/confusion_matrix.png) | ![Features](screenshots/feature_importance.png) |

</div>

> 📸 See the [screenshots/](screenshots/) directory for full-resolution images.

---

## 🗺️ Future Roadmap

<details>
<summary><strong>Version 1.1 – Enhanced Detection</strong></summary>

- [ ] BERT/DistilBERT transformer-based email encoder
- [ ] Real email parsing support (.eml, .msg files)
- [ ] Browser extension for Gmail / Outlook integration
- [ ] Email header analysis (SPF, DKIM, DMARC checks)
- [ ] Attachment scanning for malicious macro detection

</details>

<details>
<summary><strong>Version 1.2 – Threat Intelligence</strong></summary>

- [ ] Integration with VirusTotal API for URL reputation lookup
- [ ] Abuse.ch URLhaus blacklist cross-reference
- [ ] WHOIS domain age analysis
- [ ] Real-time phishing domain database sync
- [ ] IP geolocation and ASN enrichment

</details>

<details>
<summary><strong>Version 2.0 – Enterprise Platform</strong></summary>

- [ ] Multi-tenant user authentication (JWT/OAuth)
- [ ] PostgreSQL database for email history & audit trail
- [ ] Webhook integration with SIEM platforms (Splunk, Elastic)
- [ ] SMTP relay integration for live email interception
- [ ] Admin dashboard with team management
- [ ] Scheduled batch report generation (PDF)

</details>

<details>
<summary><strong>Version 3.0 – AI & Research</strong></summary>

- [ ] LLM-powered natural language threat explanation
- [ ] Active learning loop for continuous model improvement
- [ ] Federated learning for privacy-preserving training
- [ ] Graph neural network for link relationship mapping
- [ ] Adversarial robustness testing suite

</details>

---

## 🤝 Contributing

We warmly welcome contributions from the community! PhishGuard AI thrives on open collaboration.

Please read our [CONTRIBUTING.md](CONTRIBUTING.md) guide for full details.

**Quick Contribution Steps:**
```bash
# 1. Fork the repository on GitHub
# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/phishguard-ai.git

# 3. Create a feature branch
git checkout -b feat/your-amazing-feature

# 4. Make changes, then commit (Conventional Commits)
git commit -m "feat: add real-time email header parsing"

# 5. Push to your fork
git push origin feat/your-amazing-feature

# 6. Open a Pull Request on GitHub
```

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](CONTRIBUTING.md)

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

```
MIT License — Copyright (c) 2026 SUBRAHMANYA2726

Permission is granted to use, copy, modify, and distribute this software
for any purpose with or without fee, subject to the copyright notice.
```

---

## 👨‍💻 Author

<div align="center">

<img src="https://github.com/SUBRAHMANYA2726.png" width="100" height="100" style="border-radius:50%;" alt="Author Avatar"/>

**Subrahmanya**

[![GitHub](https://img.shields.io/badge/GitHub-SUBRAHMANYA2726-181717?style=for-the-badge&logo=github)](https://github.com/SUBRAHMANYA2726)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/SUBRAHMANYA2726)

*Cybersecurity enthusiast & ML engineer building intelligent threat detection systems.*

</div>

---

## 🙏 Acknowledgements

- [Scikit-Learn](https://scikit-learn.org/) — The gold standard ML library for Python
- [APWG](https://apwg.org/) — Anti-Phishing Working Group for phishing statistics
- [UCI Machine Learning Repository](https://archive.ics.uci.edu/) — Reference datasets
- [React](https://react.dev/) — UI library powering the dashboard
- [Chart.js](https://www.chartjs.org/) — Visualization engine
- [Lucide Icons](https://lucide.dev/) — Beautiful icon set
- [Shields.io](https://shields.io/) — Badge generation service
- [Conventional Commits](https://www.conventionalcommits.org/) — Commit message standard
- [Contributor Covenant](https://www.contributor-covenant.org/) — Code of conduct standard

---

## 📚 References

1. Dhamija, R., Tygar, J. D., & Hearst, M. (2006). *Why Phishing Works*. CHI 2006.
2. Abu-Nimeh, S., et al. (2007). *A Comparison of Machine Learning Techniques for Phishing Detection*. eCrime '07.
3. IBM Security. (2023). *Cost of a Data Breach Report 2023*. IBM Corporation.
4. APWG. (2023). *Phishing Activity Trends Report Q4 2023*.
5. Pedregosa, F., et al. (2011). *Scikit-learn: Machine Learning in Python*. JMLR 12(85):2825–2830.

---

<div align="center">

**⭐ If PhishGuard AI helps you, please give it a star — it motivates continued development! ⭐**

<br/>

*Made with ❤️ and 🛡️ by [SUBRAHMANYA2726](https://github.com/SUBRAHMANYA2726)*

<br/>

[![Star History Chart](https://api.star-history.com/svg?repos=SUBRAHMANYA2726/phishguard-ai&type=Date)](https://star-history.com/#SUBRAHMANYA2726/phishguard-ai)

</div>
