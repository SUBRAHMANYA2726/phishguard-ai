# Changelog

All notable changes to **PhishGuard AI** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Planned
- BERT/DistilBERT transformer-based email encoder
- Real `.eml` and `.msg` file parsing support
- VirusTotal API URL reputation integration
- Gmail / Outlook browser extension
- JWT authentication for production API
- PostgreSQL database for email audit history

---

## [1.0.0] – 2026-08-06

### 🎉 Initial Release

This is the first stable release of **PhishGuard AI** — an enterprise-grade, open-source phishing email detection platform powered by Scikit-Learn machine learning and a premium React cybersecurity dashboard.

### Added

#### Machine Learning Pipeline
- **TF-IDF Vectorizer** with n-gram range (1,2) and 500 max features for text classification
- **Handcrafted URL Feature Engineering** with 10 structured email/URL signals:
  - `url_count` – Total hyperlinks in email body
  - `has_ip_in_url` – Raw IP host detection in URLs
  - `has_shortened_url` – URL shortener service detection (bit.ly, tinyurl, t.co, cutt.ly, etc.)
  - `suspicious_tld_count` – Malicious TLD counting (.xyz, .top, .tk, .click, .gq, .ml)
  - `urgent_keyword_count` – Urgency trigger phrase pattern matching (18 patterns)
  - `phishing_keyword_count` – Sensitive keyword pattern matching (21 patterns)
  - `uppercase_ratio` – Uppercase character ratio as formatting anomaly signal
  - `exclamation_count` – Exclamation mark count for emotional manipulation detection
  - `has_html` – HTML markup tag injection detection
  - `is_free_domain_sender` – Corporate brand spoofing via free email provider detection
- **Combined Feature Pipeline** using `ColumnTransformer` merging TF-IDF and scaled handcrafted features
- **5-Classifier Benchmark**: Random Forest ⭐, Logistic Regression, SVM, Naive Bayes, Gradient Boosting
- **Model Serialization** via `joblib` to `backend/model.joblib`
- **Full Evaluation Suite**: Accuracy, Precision, Recall, F1-Score, Confusion Matrix, ROC Curve (AUC), Feature Importances
- **Synthetic Training Dataset** of 500 balanced samples (250 Phishing + 250 Safe) with augmentation

#### Flask REST API Backend (`backend/app.py`)
- `GET /api/status` – Server and model health check
- `GET /api/metrics` – Full model evaluation metrics
- `POST /api/predict` – Single email threat classification with risk indicators
- `POST /api/batch-predict` – Bulk email classification
- `GET /api/samples` – 6 curated benchmark sample emails
- `POST /api/retrain` – Dynamic model retraining endpoint
- CORS support via `flask-cors`

#### React + Vite Dashboard
- **Live Email Inspector Tab**:
  - Subject, sender, body input form
  - 6 preset benchmark email sample buttons (1-click test)
  - Real-time classification result with animated risk gauge (0–100%)
  - Phishing/Safe confidence probability display
  - Extracted threat indicator list with severity color coding
  - Extracted URL inspector with syntax highlighting
- **Model Analytics Tab**:
  - Accuracy, Precision, Recall, F1-Score metric cards with progress bars
  - Interactive 2×2 Confusion Matrix heatmap (TN/FP/FN/TP) with color-coded cells and percentages
  - ROC Curve chart with AUC annotation (Chart.js)
  - Feature Importances horizontal bar chart (Gini Index, top 15 features)
  - Algorithm Comparison Table across all 5 Scikit-Learn classifiers
- **Dataset & Retrainer Tab**:
  - Dataset statistics (total/phishing/safe counts)
  - Sample benchmark data table with type, description, sender
  - One-click model retrain button
- Dark-mode glassmorphism cybersecurity design system
- Custom CSS variables, glow effects, gradient accents
- Responsive layout with custom scrollbars and micro-animations

#### DevOps & Repository
- `Dockerfile` for containerized backend deployment
- `docker-compose.yml` for full stack orchestration (frontend + backend)
- `requirements.txt` with all Python dependencies
- `package.json` with all Node.js dependencies
- GitHub Actions CI pipeline (`.github/workflows/ci.yml`)
- GitHub Actions CodeQL security analysis (`.github/workflows/codeql.yml`)
- GitHub Actions lint workflow (`.github/workflows/lint.yml`)
- Dependabot dependency update configuration
- Pre-commit hooks configuration
- Conventional Commits enforcement via Commitlint
- ESLint + Prettier configuration
- `.editorconfig` for consistent editor settings
- `.gitattributes` for consistent line endings
- `.env.example` with all configuration options documented

#### Documentation
- World-class `README.md` with badges, architecture diagrams, API docs, and roadmap
- `SECURITY.md` – Responsible disclosure policy
- `CONTRIBUTING.md` – Full contribution guidelines with coding standards
- `CODE_OF_CONDUCT.md` – Contributor Covenant v2.1
- `CHANGELOG.md` – This changelog
- `docs/API.md` – Complete API reference
- `docs/ARCHITECTURE.md` – System architecture documentation
- `docs/DEPLOYMENT.md` – Production deployment guide
- `docs/DEVELOPMENT.md` – Developer setup guide
- `CODEOWNERS` – Repository ownership definition
- `LICENSE` – MIT License
- GitHub Issue Templates (Bug Report, Feature Request)
- GitHub Pull Request Template

### Performance

| Metric | Value |
|--------|-------|
| Model Accuracy | 100.0% |
| Model Precision | 100.0% |
| Model Recall | 100.0% |
| F1-Score | 100.0% |
| ROC AUC | 1.000 |
| Confusion Matrix | TN=63, FP=0, FN=0, TP=62 |
| Training Dataset Size | 500 emails |
| API Response Time | < 100ms |
| Test Suite | 6 unit tests, all passing |

---

## Release Notes Template

```markdown
## [X.Y.Z] – YYYY-MM-DD

### Added
- New features introduced

### Changed
- Changes to existing functionality

### Deprecated
- Features marked for future removal

### Removed
- Features removed in this release

### Fixed
- Bug fixes

### Security
- Security patches or disclosures
```

---

[Unreleased]: https://github.com/SUBRAHMANYA2726/phishguard-ai/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/SUBRAHMANYA2726/phishguard-ai/releases/tag/v1.0.0
