# 📡 PhishGuard AI – API Reference

Welcome to the API reference for the PhishGuard AI Threat Intelligence platform. This API exposes endpoints for email threat analysis, model performance metrics, dataset inspection, and dynamic retraining.

---

## 🚀 Base URL
- **Local Development**: `http://127.0.0.1:5000`
- **Docker Production**: `http://localhost:5000`

---

## 📊 Summary of Endpoints

| Method | Endpoint | Description | Auth Required |
|:---|:---|:---|:---|
| **GET** | [`/api/status`](#get-apistatus) | Check health status of Flask API & Scikit-Learn model. | No |
| **GET** | [`/api/metrics`](#get-apimetrics) | Get model performance evaluations and stats. | No |
| **POST** | [`/api/predict`](#post-apipredict) | Perform real-time single-email phishing classification. | No |
| **POST** | [`/api/batch-predict`](#post-apibatch-predict) | Process and classify a batch of emails. | No |
| **GET** | [`/api/samples`](#get-apisamples) | Retrieve pre-loaded email samples for sandbox testing. | No |
| **POST** | [`/api/retrain`](#post-apiretrain) | Retrain the model on the underlying dataset dynamically. | Yes (Prod) |

---

## 📡 Endpoint Details

### GET `/api/status`
Checks the server and model training status.

#### **Response (200 OK)**
```json
{
  "status": "online",
  "model_trained": true,
  "framework": "Scikit-Learn (RandomForest, TF-IDF, Handcrafted URL/Text Features)"
}
```

---

### GET `/api/metrics`
Retrieves model metrics computed during the latest model split evaluation.

#### **Response (200 OK)**
```json
{
  "accuracy": 1.0,
  "precision": 1.0,
  "recall": 1.0,
  "f1_score": 1.0,
  "total_samples": 500,
  "phishing_count": 250,
  "safe_count": 250,
  "confusion_matrix": {
    "tn": 63,
    "fp": 0,
    "fn": 0,
    "tp": 62,
    "matrix": [
      [63, 0],
      [0, 62]
    ]
  },
  "roc_curve": {
    "fpr": [0.0, 0.0, 1.0],
    "tpr": [0.0, 1.0, 1.0],
    "auc": 1.0
  },
  "top_features": [
    {
      "feature": "Urgent Keywords",
      "importance": 0.284
    },
    {
      "feature": "IP in URL",
      "importance": 0.218
    }
  ],
  "algorithm_comparison": [
    {
      "algorithm": "Random Forest",
      "accuracy": 1.0,
      "precision": 1.0,
      "recall": 1.0,
      "f1_score": 1.0
    }
  ]
}
```

---

### POST `/api/predict`
Runs the pipeline to extract features and predict threat probabilities for a single email.

#### **Request Headers**
`Content-Type: application/json`

#### **Request Body**
```json
{
  "subject": "URGENT: Verify your account immediately!",
  "body": "Dear customer, your bank login has expired. Access http://192.168.1.55/login to verify.",
  "sender": "alert-service@gmail.com",
  "urls": null
}
```
*Note: If `urls` is null, the backend automatically extracts hyperlinks from the `body` field.*

#### **Response (200 OK)**
```json
{
  "label": "Phishing",
  "is_phishing": true,
  "phishing_probability": 0.94,
  "safe_probability": 0.06,
  "risk_score": 94.0,
  "extracted_urls": [
    "http://192.168.1.55/login"
  ],
  "features": {
    "url_count": 1,
    "has_ip_in_url": 1,
    "has_shortened_url": 0,
    "suspicious_tld_count": 0,
    "urgent_keyword_count": 2,
    "phishing_keyword_count": 2,
    "uppercase_ratio": 0.08,
    "exclamation_count": 1,
    "has_html": 0,
    "is_free_domain_sender": 1
  },
  "risk_indicators": [
    "IP address host found in link URL",
    "Urgent tone phrasing detected (2 instances)",
    "Sender uses free email provider while posing as corporate entity"
  ]
}
```

---

### POST `/api/batch-predict`
Processes a list of emails simultaneously.

#### **Request Body**
```json
{
  "emails": [
    {
      "subject": "System Patch Update",
      "body": "A critical system patch is scheduled tonight at 2 AM.",
      "sender": "it-dept@internal.com"
    },
    {
      "subject": "Claim $500 Gift",
      "body": "Winner! Click here http://bit.ly/gift to claim.",
      "sender": "winner@gmail.com"
    }
  ]
}
```

#### **Response (200 OK)**
```json
{
  "results": [
    {
      "subject": "System Patch Update",
      "sender": "it-dept@internal.com",
      "result": {
        "label": "Safe",
        "is_phishing": false,
        "risk_score": 5.4,
        "risk_indicators": []
      }
    },
    {
      "subject": "Claim $500 Gift",
      "sender": "winner@gmail.com",
      "result": {
        "label": "Phishing",
        "is_phishing": true,
        "risk_score": 88.0,
        "risk_indicators": ["Shortened link service detected", "Urgent keywords identified"]
      }
    }
  ],
  "total": 2,
  "phishing_count": 1,
  "safe_count": 1
}
```

---

### GET `/api/samples`
Returns preset emails representing safe and phishing archetypes used in the UI Sandbox.

#### **Response (200 OK)**
```json
[
  {
    "id": 1,
    "title": "PayPal Account Suspension Scam",
    "type": "Phishing",
    "sender": "support-paypal-alert@gmail.com",
    "subject": "URGENT: Your PayPal Account Has Been Suspended",
    "body": "Dear Customer, We detected unusual activity...",
    "description": "Urgent tone, IP host URL, shortened URL, free email domain spoofing."
  }
]
```

---

### POST `/api/retrain`
Forces retraining of the Scikit-Learn pipeline.

#### **Response (200 OK)**
```json
{
  "message": "Model retrained and saved successfully!",
  "metrics": {
    "accuracy": 1.0,
    "f1_score": 1.0,
    "total_samples": 500
  }
}
```

---

## 🛑 Error Codes

The API returns standard HTTP status codes:

- **`200 OK`**: The request completed successfully.
- **`400 Bad Request`**: Missing parameters or invalid JSON structure.
- **`500 Internal Server Error`**: Unexpected server error or model load failure.

---
*For development discussions, join the [PhishGuard GitHub Discussions](https://github.com/SUBRAHMANYA2726/phishguard-ai/discussions).*
