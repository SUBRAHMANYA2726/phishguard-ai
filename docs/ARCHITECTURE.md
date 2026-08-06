# 🏗️ PhishGuard AI – System Architecture

This document describes the architectural layout, pipeline processing flow, data entities, and component relationships of the PhishGuard AI Threat Intelligence platform.

---

## 🗺️ System Architecture

PhishGuard AI follows a decoupled Client-Server architecture designed to scale both frontend visualization and machine learning execution independently.

```
                  ┌──────────────────────────────┐
                  │   Vite + React Dashboard     │
                  │   - Live Email Sandbox       │
                  │   - Metric Heatmaps & Charts │
                  │   - Dataset Control Hub      │
                  └──────────────┬───────────────┘
                                 │
                                 │ HTTP/JSON (Port 3000 -> Proxy to 5000)
                                 ▼
                  ┌──────────────────────────────┐
                  │    Flask REST API Gateway    │
                  │   - Route Handler Middleware │
                  │   - JSON Payload Validator   │
                  │   - CORS Security Headers    │
                  └──────────────┬───────────────┘
                                 │
                                 │ In-memory inference
                                 ▼
                  ┌──────────────────────────────┐
                  │  Machine Learning Pipeline  │
                  │   - TF-IDF Vectorizer (NLP)  │
                  │   - URL & Struct Extractor   │
                  │   - RandomForest Classifier  │
                  └──────────────┬───────────────┘
                                 │
                                 │ Loads / Persists
                                 ▼
                  ┌──────────────────────────────┐
                  │      model.joblib File       │
                  └──────────────────────────────┘
```

---

## 🔄 Sequence Diagram (Email Threat Scan)

The sequence diagram below models the lifecycle of a single prediction request from user interaction to feature vectorization, inference execution, and diagnostic feedback.

```mermaid
sequenceDiagram
    autonumber
    actor User as Security Analyst / Sandbox User
    participant Frontend as React Dashboard (SPA)
    participant Backend as Flask API Gateway
    participant Pipeline as ML Feature Pipeline
    participant Model as RandomForest (joblib)

    User->>Frontend: Enter Subject, Body, Sender
    Frontend->>Backend: POST /api/predict {subject, body, sender}
    Note over Backend: Validate input structure
    Backend->>Pipeline: extract_email_features(subj, body, sender)
    activate Pipeline
    Pipeline->>Pipeline: Check URL presence, shorteners, IP hosts, TLDs
    Pipeline->>Pipeline: Scan keywords (urgency & brand target lists)
    Pipeline->>Pipeline: Calculate uppercase ratio & exclamation density
    Pipeline-->>Backend: Return handcrafted feature vector
    deactivate Pipeline
    Backend->>Pipeline: transform_text_tfidf(subj, body)
    Pipeline-->>Backend: Return TF-IDF matrix
    Backend->>Model: predict_proba([Combined Feature Matrix])
    activate Model
    Model-->>Backend: Return classification class & probabilities
    deactivate Model
    Note over Backend: Compile triggered warnings & risk status
    Backend-->>Frontend: HTTP 200 {label, risk_score, risk_indicators, URLs}
    Frontend-->>User: Render Threat Dial Gauge, Indicators, & Highlighting
```

---

## 📂 Entity-Relationship (ER) Diagram (Corpus Structure)

While the base project loads datasets in-memory, the conceptual schema below maps how the threat classification entities align.

```mermaid
erDiagram
    EMAIL_CORPUS {
        int id PK
        string subject "Subject line of email"
        string body "Entire body content"
        string sender "Sender email address"
        int label "0: Safe, 1: Phishing"
    }

    EXTRACTED_FEATURE {
        int id PK
        int email_id FK "References EMAIL_CORPUS"
        int url_count "Count of hyperlinked domains"
        int has_ip_in_url "Binary flag for IP hosts"
        int has_shortened_url "Binary flag for shorteners"
        int suspicious_tld_count "Malicious TLD occurrence count"
        int urgent_keyword_count "Instances of urgent phrases"
        int phishing_keyword_count "Instances of sensitive terms"
        float uppercase_ratio "Proportion of caps"
        int exclamation_count "Count of exclamation points"
        int has_html "Flag for HTML content"
        int is_free_domain_sender "Flag for brand spoofing"
    }

    MODEL_RUN {
        int run_id PK
        timestamp run_time
        float accuracy "Computed validation accuracy"
        float precision "Precision score"
        float recall "Recall score"
        float f1_score "F1 score"
        string serial_path "Path to joblib file"
    }

    EMAIL_CORPUS ||--|| EXTRACTED_FEATURE : "analyzed_to"
    MODEL_RUN ||--o{ EMAIL_CORPUS : "trained_on"
```

---

## 🔄 Machine Learning Flowchart

The workflow of training, evaluation, and production predictions is visualised in this pipeline block:

```mermaid
flowchart TD
    A[Start Pipeline] --> B{Action?}
    B -->|Train Mode| C[Load raw email CSV corpus]
    C --> D[Extract URL & Text Features]
    D --> E[Compute TF-IDF Matrix]
    E --> F[Combine Features into sparse array]
    F --> G[Train RandomForest, SVM, NaiveBayes, etc.]
    G --> H[Select Random Forest & save joblib]
    H --> I[Output performance metrics & confusion matrix]
    
    B -->|Predict Mode| J[Receive subject, body, sender]
    J --> K[Regex Extract URLs & sender domain]
    K --> L[Calculate Handcrafted features]
    L --> M[Perform TF-IDF & Scaler transformation]
    M --> N[Predict probability with joblib model]
    N --> O[Compile risk_indicators & warnings]
    O --> P[Return response payload]
```

---

## 🛠️ Design Patterns Applied

1. **Transformer Pipeline Pattern**: Utilizing Scikit-Learn `BaseEstimator` and `TransformerMixin` to construct custom fit-transform pipelines (`HandcraftedFeatureExtractor`).
2. **ColumnTransformer Pattern**: Seamlessly merging sparse TF-IDF vectors with dense, standardized handcrafted URL features.
3. **Proxy Pattern**: Configuring the Vite server to proxy requests to `/api` locally, bypassing local CORS restrictions during development.
4. **Explainable AI (XAI) Pattern**: Supplementing categorical predictions with probability matrices and granular triggers, allowing the end user to understand the decision path.
