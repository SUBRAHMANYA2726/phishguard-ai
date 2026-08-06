## 📋 Pull Request Description

<!-- Provide a concise but thorough description of your changes. What does this PR do? -->

## 🔗 Related Issue(s)

<!-- Link to related issues using GitHub closing keywords -->
<!-- Examples: "Closes #42", "Fixes #17", "Resolves #99" -->

Closes #

## 🔄 Type of Change

<!-- Check all that apply -->

- [ ] 🐛 **Bug fix** – Non-breaking change that fixes an issue
- [ ] ✨ **New feature** – Non-breaking change that adds functionality
- [ ] 💥 **Breaking change** – Fix or feature that changes existing behavior
- [ ] 📚 **Documentation** – Documentation-only changes
- [ ] 🔧 **Refactor** – Code restructuring without functionality change
- [ ] ⚡ **Performance** – Improves performance without changing behavior
- [ ] 🔒 **Security** – Fixes a security vulnerability
- [ ] 🧪 **Tests** – Adds or improves test coverage
- [ ] 🚀 **CI/CD** – Changes to the CI/CD pipeline
- [ ] 🐳 **Docker** – Changes to Docker or deployment configuration

## 🤖 ML Model Changes (if applicable)

- [ ] Feature extractor modified
- [ ] Training dataset modified
- [ ] Model re-trained and evaluated
- [ ] Accuracy is maintained or improved

**Before/After Metrics** (fill if model was changed):

| Metric | Before | After |
|--------|--------|-------|
| Accuracy | | |
| Precision | | |
| Recall | | |
| F1-Score | | |

## 🖥️ UI/UX Changes (if applicable)

<!-- Attach screenshots or screen recordings for visual changes -->

| Before | After |
|--------|-------|
| (screenshot) | (screenshot) |

## ✅ Pre-Submission Checklist

**General**
- [ ] My code follows the coding standards in [CONTRIBUTING.md](../CONTRIBUTING.md)
- [ ] I have performed a self-review of my own code
- [ ] I have added comments for complex or non-obvious logic
- [ ] My changes generate no new warnings or errors

**Tests**
- [ ] I have added unit tests that prove my fix/feature works
- [ ] All existing tests pass (`pytest backend/test_model.py`)
- [ ] Frontend builds without errors (`npm run build`)
- [ ] ESLint passes (`npm run lint`)

**Documentation**
- [ ] I have updated `CHANGELOG.md` with my changes
- [ ] I have updated relevant documentation (`docs/`, `README.md`)
- [ ] API changes are reflected in `docs/API.md`

**Commit Quality**
- [ ] Commits follow [Conventional Commits](https://www.conventionalcommits.org/) format
- [ ] Branch name follows the naming convention (`feat/`, `fix/`, `docs/`)

## 📌 Testing Instructions

<!-- Step-by-step instructions for reviewers to test your changes -->

1. Checkout this PR branch: `git checkout pr-branch-name`
2. Start the backend: `python backend/app.py`
3. Start the frontend: `npm run dev`
4. Navigate to `http://localhost:3000`
5. Test: ...

## 💬 Additional Notes

<!-- Any additional information for the reviewer – design decisions, trade-offs, known limitations -->

---

> 🙏 Thank you for contributing to PhishGuard AI! We'll review your PR within 5 business days.
