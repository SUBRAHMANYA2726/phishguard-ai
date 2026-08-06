# Security Policy

## 🛡️ PhishGuard AI – Security Policy

We take the security of PhishGuard AI seriously. This document outlines our security policy, supported versions, how to report vulnerabilities responsibly, and our commitment to the security research community.

---

## Supported Versions

The following versions of PhishGuard AI are currently receiving security updates:

| Version | Supported          | Status              |
|---------|--------------------|---------------------|
| 1.x     | ✅ Yes             | Actively maintained |
| < 1.0   | ❌ No              | End of life         |

> We strongly recommend always using the latest stable release.

---

## Reporting a Vulnerability

> ⚠️ **Please do NOT report security vulnerabilities as public GitHub Issues.**
> Public disclosure before a patch is available endangers all users.

### Responsible Disclosure Process

If you discover a security vulnerability in PhishGuard AI, please report it privately using one of the following methods:

**Option 1: GitHub Private Security Advisory (Preferred)**

Use GitHub's built-in private vulnerability reporting:

1. Navigate to the [Security tab](https://github.com/SUBRAHMANYA2726/phishguard-ai/security)
2. Click **"Report a vulnerability"**
3. Fill in the advisory details

**Option 2: Direct Email**

Send a detailed vulnerability report to:

```
security@phishguard-ai.dev
```

> Encrypt sensitive reports using our PGP key (available on request).

---

## What to Include in Your Report

To help us triage and resolve the vulnerability as quickly as possible, please include:

| Field | Description |
|-------|-------------|
| **Type** | Type of vulnerability (e.g., XSS, SQL Injection, RCE, SSRF) |
| **Component** | Affected component (e.g., Flask API, ML pipeline, frontend) |
| **Version** | PhishGuard AI version where vulnerability exists |
| **Description** | Clear, detailed description of the vulnerability |
| **Reproduction Steps** | Step-by-step instructions to reproduce |
| **Proof of Concept** | PoC code or screenshots (if applicable) |
| **Impact Assessment** | Potential impact if exploited |
| **Suggested Fix** | Your recommended fix (optional but appreciated) |

---

## Response Timeline

We are committed to the following response timeline:

| Stage | Timeframe |
|-------|-----------|
| Initial acknowledgement | **48 hours** |
| Preliminary assessment | **5 business days** |
| Patch development begins | **10 business days** |
| Fix released (for critical) | **30 days or less** |
| Public disclosure | **After patch is released** |

---

## Responsible Disclosure Policy

PhishGuard AI follows **coordinated vulnerability disclosure (CVD)**:

1. Reporter submits vulnerability privately
2. We acknowledge within 48 hours
3. We collaborate on the fix with the reporter
4. A security patch is released
5. The vulnerability is publicly disclosed (CVE or GitHub Advisory)
6. Reporter is credited in the release notes

We will **not** take legal action against good-faith security researchers who:
- Report vulnerabilities privately and responsibly
- Do not exploit or exfiltrate data beyond what is needed to demonstrate the vulnerability
- Do not perform denial-of-service attacks
- Do not violate user privacy or compromise production systems

---

## Security Best Practices

### For Developers

- **Rotate secrets frequently**: API keys, Flask secret keys, JWT secrets
- **Never commit secrets**: Use `.env` files and reference `.env.example`
- **Use dependency scanning**: Run `pip audit` and `npm audit` regularly
- **Keep dependencies updated**: Use Dependabot or Renovate bot
- **Input validation**: Always validate and sanitize user-supplied email content
- **Model security**: Do not expose raw model files publicly; restrict `/api/retrain`
- **Rate limiting**: Implement rate limiting on prediction endpoints in production
- **HTTPS only**: Use TLS/SSL in all production deployments
- **Least privilege**: Run Docker containers as non-root users

### For Self-Hosted Deployments

```bash
# Always use environment variables for secrets
export FLASK_SECRET_KEY="$(openssl rand -hex 32)"

# Use production-grade WSGI server (not Flask dev server)
gunicorn -w 4 -b 0.0.0.0:5000 backend.app:app

# Enable HTTPS with Let's Encrypt
certbot --nginx -d yourdomain.com

# Restrict CORS in production
CORS_ORIGINS=https://yourdomain.com
```

---

## Known Security Considerations

| Area | Consideration |
|------|---------------|
| ML Model | The model is trained on a synthetic dataset. False negatives are possible for novel phishing techniques. |
| API | The `/api/retrain` endpoint should be protected with authentication in production. |
| Uploads | Email body content is not stored. All analysis is performed in-memory. |
| Dependencies | Monitor `requirements.txt` and `package.json` for CVEs using Dependabot. |

---

## Security Hall of Fame

We sincerely thank the following security researchers for responsible disclosure:

*No vulnerabilities reported yet — be the first!*

---

## Contact

- **Security Email**: security@phishguard-ai.dev
- **GitHub Security**: [Report via GitHub](https://github.com/SUBRAHMANYA2726/phishguard-ai/security/advisories/new)
- **Maintainer**: [@SUBRAHMANYA2726](https://github.com/SUBRAHMANYA2726)

---

*This security policy was last updated: 2026-08-06*
