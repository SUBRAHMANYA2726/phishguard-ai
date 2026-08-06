# Contributing to PhishGuard AI

<div align="center">

Thank you for your interest in contributing to **PhishGuard AI**! 🎉

We welcome contributions of all kinds — from bug reports and documentation improvements to new features and machine learning enhancements.

</div>

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Branching Strategy](#branching-strategy)
- [Commit Message Convention](#commit-message-convention)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Issue Guidelines](#issue-guidelines)
- [What to Contribute](#what-to-contribute)
- [Community & Support](#community--support)

---

## 📜 Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).  
We are committed to making this community welcoming, inclusive, and respectful for everyone.

---

## 🚀 Getting Started

### 1. Fork the Repository

Click the **Fork** button at the top-right of the [PhishGuard AI repository](https://github.com/SUBRAHMANYA2726/phishguard-ai) to create your own copy.

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/phishguard-ai.git
cd phishguard-ai
```

### 3. Add Upstream Remote

```bash
git remote add upstream https://github.com/SUBRAHMANYA2726/phishguard-ai.git
git fetch upstream
```

---

## ⚙️ Development Setup

### Python Backend

```bash
# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (macOS / Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Install development extras
pip install pytest pytest-cov flake8 black isort

# Copy environment variables
cp .env.example .env

# Train the ML model (first time)
python backend/phishing_detector.py

# Run tests
pytest backend/test_model.py -v

# Start the API server
python backend/app.py
```

### React Frontend

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Check formatting
npx prettier --check "src/**/*.{jsx,js,css}"
```

### Pre-commit Hooks Setup (Recommended)

```bash
# Install pre-commit
pip install pre-commit

# Install hooks
pre-commit install

# Run manually
pre-commit run --all-files
```

---

## 🌿 Branching Strategy

We follow **GitHub Flow** with the following branch naming conventions:

| Branch Prefix | Usage | Example |
|--------------|-------|---------|
| `feat/` | New features | `feat/bert-email-encoder` |
| `fix/` | Bug fixes | `fix/url-shortener-detection` |
| `docs/` | Documentation | `docs/api-reference-update` |
| `refactor/` | Code refactoring | `refactor/feature-extractor` |
| `test/` | Adding tests | `test/batch-predict-coverage` |
| `chore/` | Maintenance | `chore/update-dependencies` |
| `ci/` | CI/CD changes | `ci/add-docker-workflow` |
| `security/` | Security fixes | `security/cors-hardening` |

```bash
# Always branch from main
git checkout main
git pull upstream main
git checkout -b feat/your-feature-name
```

---

## 📝 Commit Message Convention

We follow the **[Conventional Commits](https://www.conventionalcommits.org/)** specification.

### Format

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

### Types

| Type | Description |
|------|-------------|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation changes |
| `style` | Code formatting (no logic change) |
| `refactor` | Code restructuring (no feature/fix) |
| `test` | Adding or updating tests |
| `chore` | Build process or tooling changes |
| `perf` | Performance improvements |
| `ci` | CI/CD configuration |
| `security` | Security improvements |
| `revert` | Reverting a previous commit |

### Examples

```bash
feat(ml): add BERT email body encoder for transformer-based classification
fix(api): handle empty email body in /api/predict endpoint
docs(readme): add Docker deployment section
test(detector): add unit test for IP-in-URL feature extraction
chore(deps): upgrade scikit-learn to 1.6.0
security(cors): restrict allowed origins to production domain
```

---

## 🔍 Pull Request Process

### Before Submitting

- [ ] Code follows our [Coding Standards](#coding-standards)
- [ ] All existing tests pass (`pytest`, `npm run lint`)
- [ ] New tests added for new features or bug fixes
- [ ] Documentation updated where applicable
- [ ] Branch is up-to-date with `main`
- [ ] PR description is clear and complete

### Submitting Your Pull Request

1. **Push** your branch to your fork:
   ```bash
   git push origin feat/your-feature-name
   ```

2. **Open a Pull Request** on GitHub:
   - Use the PR template provided
   - Reference any related issues: `Closes #42`
   - Add clear screenshots for UI changes

3. **Review process**:
   - A maintainer will review within **5 business days**
   - Respond to review comments promptly
   - Once approved, a maintainer will merge the PR

### Merging Policy

- All PRs require at least **1 maintainer approval**
- All CI checks must pass (tests, lint, CodeQL)
- PRs are merged using **Squash and Merge** for clean history

---

## 🧑‍💻 Coding Standards

### Python (Backend)

- Follow **PEP 8** style guide
- Use **Black** for formatting (`black backend/`)
- Use **isort** for import ordering (`isort backend/`)
- Use **flake8** for linting (`flake8 backend/`)
- Use descriptive variable names; avoid single-letter vars (except in loops)
- Add type hints to function signatures where practical
- Write docstrings for all classes and public functions

```python
# ✅ Good
def extract_email_features(subject: str, body: str, sender: str = "") -> dict:
    """
    Extract handcrafted URL and text-based features from an email.

    Args:
        subject: Email subject line.
        body: Email body content (may contain HTML and embedded URLs).
        sender: Sender email address for domain spoofing analysis.

    Returns:
        Dictionary of numeric feature values.
    """
    ...

# ❌ Bad
def f(s, b, snd=""):
    # process email
    ...
```

### JavaScript / React (Frontend)

- Use **ES2022+** features; avoid legacy patterns
- Use **Prettier** for formatting (`npx prettier --write "src/**"`)
- Use **ESLint** for linting (`npm run lint`)
- Functional components with React Hooks (no class components)
- Props should be destructured at function signature
- CSS: Use CSS variables from `index.css` design tokens; no inline styles except for dynamic values

```jsx
// ✅ Good
export default function MetricCard({ title, value, icon: Icon, color }) {
  return (
    <div className="glass-card" style={{ borderColor: color }}>
      <Icon size={22} color={color} />
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

// ❌ Bad
export default function MetricCard(props) {
  return <div style={{background: "rgba(0,0,0,0.5)", padding: "20px"}}>{props.title}</div>
}
```

---

## 📌 Issue Guidelines

### Reporting Bugs

Use the [Bug Report Template](.github/ISSUE_TEMPLATE/bug_report.md) and include:

- Clear, descriptive title
- Steps to reproduce the issue
- Expected vs actual behavior
- Screenshots or logs if applicable
- Your environment (OS, Python version, Node version)

### Requesting Features

Use the [Feature Request Template](.github/ISSUE_TEMPLATE/feature_request.md) and include:

- Clear problem statement
- Proposed solution or idea
- Why this feature benefits the project
- Any relevant prior art or references

### Issue Labels

| Label | Description |
|-------|-------------|
| `bug` | Confirmed bug reports |
| `enhancement` | Feature requests |
| `documentation` | Documentation improvements |
| `good first issue` | Beginner-friendly tasks |
| `help wanted` | Extra eyes/hands needed |
| `ml-model` | ML/AI model improvements |
| `security` | Security-related issues |
| `performance` | Performance improvements |
| `wontfix` | Will not be addressed |

---

## 💡 What to Contribute

### Great First Contributions

Look for issues labeled [`good first issue`](https://github.com/SUBRAHMANYA2726/phishguard-ai/issues?q=label%3A%22good+first+issue%22):

- Improve unit test coverage
- Add new phishing email samples to the dataset
- Add new URL feature extractors
- Improve documentation or README sections
- Fix typos or formatting issues

### Advanced Contributions

- Add transformer-based (BERT/DistilBERT) email encoder
- Implement real `.eml` / `.msg` file parsing
- Integrate VirusTotal API for real-time URL reputation
- Build SMTP relay integration for live email interception
- Implement JWT authentication for the API
- Create a browser extension (Chrome/Firefox)

---

## 🤝 Community & Support

- **GitHub Discussions**: Ask questions and discuss ideas
- **Issues**: Report bugs and request features
- **Pull Requests**: Submit your contributions

We look forward to building PhishGuard AI together! 🛡️

---

*Thank you for contributing to open-source cybersecurity tools.*  
*— The PhishGuard AI Team*
