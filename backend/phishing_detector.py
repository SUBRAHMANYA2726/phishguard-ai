import re
import urllib.parse
import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import MultinomialNB
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix, roc_curve, auc
from sklearn.preprocessing import StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.base import BaseEstimator, TransformerMixin
import joblib
import os

# --- Suspicious Keyword Lists ---
URGENT_KEYWORDS = [
    'urgent', 'immediately', 'account suspended', 'action required', 'security alert',
    'verify now', 'unauthorized access', 'update payment', 'payroll', 'restricted',
    'suspended', 'confirm immediately', '24 hours', 'limited time', 'unusual activity',
    'important update', 'billing issue', 'deactivation notice'
]

PHISHING_KEYWORDS = [
    'password', 'bank', 'ssn', 'social security', 'credit card', 'paypal', 'microsoft',
    'apple id', 'google security', 'wire transfer', 'tax refund', 'lottery', 'winner',
    'claim reward', 'gift card', 'bitcoin', 'cryptocurrency', 'login page', 'reset link',
    'security team', 'helpdesk', 'verify account'
]

SUSPICIOUS_TLDS = ['.xyz', '.top', '.work', '.click', '.gq', '.tk', '.ml', '.country', '.zip', '.mov', '.kim', '.party']
URL_SHORTENERS = ['bit.ly', 'tinyurl.com', 't.co', 'is.gd', 'cutt.ly', 'ow.ly', 'rb.gy', 'tiny.cc', 'shorturl.at']
FREE_EMAIL_PROVIDERS = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com', 'mail.com', 'protonmail.com']

# --- Feature Extraction Helper ---
def extract_urls(text):
    url_pattern = r'https?://[^\s<>"]+|www\.[^\s<>"]+'
    return re.findall(url_pattern, text, re.IGNORECASE)

def has_ip_address(url):
    ip_pattern = r'https?://(?:\d{1,3}\.){3}\d{1,3}'
    return 1 if re.search(ip_pattern, url) else 0

def is_shortened_url(url):
    return 1 if any(shortener in url.lower() for shortener in URL_SHORTENERS) else 0

def count_suspicious_tlds(url):
    return 1 if any(url.lower().endswith(tld) or (tld + '/') in url.lower() for tld in SUSPICIOUS_TLDS) else 0

def extract_email_features(subject, body, sender="", urls=None):
    full_text = f"{subject} {body}"
    text_lower = full_text.lower()
    
    if urls is None:
        urls = extract_urls(full_text)
    
    url_count = len(urls)
    has_ip = 1 if any(has_ip_address(u) for u in urls) else 0
    shortened_count = sum(is_shortened_url(u) for u in urls)
    suspicious_tld = sum(count_suspicious_tlds(u) for u in urls)
    
    urgent_kw_count = sum(1 for kw in URGENT_KEYWORDS if kw in text_lower)
    phish_kw_count = sum(1 for kw in PHISHING_KEYWORDS if kw in text_lower)
    
    # Check caps ratio and exclamation count
    num_chars = max(len(full_text), 1)
    uppercase_count = sum(1 for c in full_text if c.isupper())
    uppercase_ratio = uppercase_count / num_chars
    exclamation_count = full_text.count('!')
    
    # HTML tag check
    has_html = 1 if re.search(r'<[a-z][\s\S]*>', full_text, re.IGNORECASE) else 0
    
    # Sender spoof check (e.g. sender poses as corporate like Paypal/Bank but uses gmail/free email)
    is_free_domain_sender = 0
    if sender:
        sender_lower = sender.lower()
        has_brand_in_name = any(brand in sender_lower for brand in ['paypal', 'bank', 'microsoft', 'netflix', 'amazon', 'apple', 'security'])
        uses_free_domain = any(sender_lower.endswith('@' + provider) or ('@' + provider) in sender_lower for provider in FREE_EMAIL_PROVIDERS)
        if has_brand_in_name and uses_free_domain:
            is_free_domain_sender = 1
            
    return {
        'url_count': url_count,
        'has_ip_in_url': has_ip,
        'has_shortened_url': 1 if shortened_count > 0 else 0,
        'suspicious_tld_count': suspicious_tld,
        'urgent_keyword_count': urgent_kw_count,
        'phishing_keyword_count': phish_kw_count,
        'uppercase_ratio': round(uppercase_ratio, 4),
        'exclamation_count': exclamation_count,
        'has_html': has_html,
        'is_free_domain_sender': is_free_domain_sender
    }

class HandcraftedFeatureExtractor(BaseEstimator, TransformerMixin):
    def fit(self, X, y=None):
        return self
        
    def transform(self, X):
        features_list = []
        for row in X:
            if isinstance(row, dict):
                subj = row.get('subject', '')
                body = row.get('body', '')
                sender = row.get('sender', '')
                urls = row.get('urls', None)
            else:
                subj = ""
                body = str(row)
                sender = ""
                urls = None
            feats = extract_email_features(subj, body, sender, urls)
            features_list.append(list(feats.values()))
        return np.array(features_list)

# --- Synthetic Benchmark Dataset Generator ---
def generate_dataset():
    phishing_samples = [
        {
            "subject": "URGENT: Your PayPal Account Has Been Suspended",
            "body": "Dear Customer, We detected unusual activity on your PayPal account. Your account has been temporarily restricted. Please verify your identity immediately by clicking here: http://192.168.1.45/paypal-login/verify.php or visiting http://bit.ly/payp-secure-update. Failure to confirm within 24 hours will result in permanent termination of your account.",
            "sender": "support-paypal-alert@gmail.com",
            "label": 1
        },
        {
            "subject": "Security Alert: Unauthorized Access Attempt Detected",
            "body": "Critical Security Notification! Someone tried to log into your Microsoft Office 365 account from an unrecognized location. Please update your password immediately at http://office365-security-update.xyz/login to secure your files.",
            "sender": "no-reply-microsoft@office-alert.top",
            "label": 1
        },
        {
            "subject": "Action Required: Your Netflix Subscription Payment Failed",
            "body": "Your payment for Netflix failed this month. To avoid service disruption, please verify your credit card details immediately on our secure portal: http://tinyurl.com/netflix-renew-card. Update password and billing info now!",
            "sender": "billing-netflix@mail.com",
            "label": 1
        },
        {
            "subject": "Final Notice: Tax Refund of $1,420.50 Available",
            "body": "You have an unclaimed IRS tax refund waiting! Click to process your payout directly to your bank account: http://irs-tax-refund-claim.work/payout. Enter SSN and bank login to verify identity.",
            "sender": "irs-refund-dept@yahoo.com",
            "label": 1
        },
        {
            "subject": "Immediate Wire Transfer Request - CEO Urgent",
            "body": "I am currently in an urgent meeting and need you to execute a confidential wire transfer of $24,500 to a new vendor right now. Do not call me as I am presenting. Wire details attached. Reply immediately with confirmation.",
            "sender": "ceo-office-update@gmail.com",
            "label": 1
        },
        {
            "subject": "Congratulations! You Won $500,000 in Mega Lottery",
            "body": "WINNER! Your email address was selected in our global sweepstakes. Claim your prize of $500,000 USD now by sending your full name, passport, and bank details to http://claim-mega-reward.click/win",
            "sender": "lottery-claim-center@mail.com",
            "label": 1
        },
        {
            "subject": "Your Bank Account Access is Limited - Verify Now!",
            "body": "Important Security Update: We noticed suspicious wire transfers from your Chase Online Banking account. Verify your account now at http://10.0.4.12/chase/bank-verify to unlock your funds.",
            "sender": "chase-security-alert@outlook.com",
            "label": 1
        },
        {
            "subject": "Amazon Invoice Confirmation #89412 - Urgent Action Needed",
            "body": "Thank you for your purchase of Apple iPhone 15 Pro Max ($1,299). If you did not place this order, click here immediately to cancel and refund your money: http://bit.ly/amazon-cancel-order-verify",
            "sender": "order-confirm-amazon@gmail.com",
            "label": 1
        },
        {
            "subject": "HR Notice: Mandatory Employee Payroll & Direct Deposit Update",
            "body": "All employees must update their direct deposit payroll account information before Friday due to system migration. Failure to update will delay your paycheck. Update your credentials at http://hr-payroll-portal.top/login",
            "sender": "hr-payroll@corporate-updates.xyz",
            "label": 1
        },
        {
            "subject": "Apple ID Locked: Unauthorized Login Attempt",
            "body": "Your Apple ID has been locked for security reasons. Please click http://appleid-security-unlock.tk to confirm your billing address, credit card number, and password to regain access.",
            "sender": "apple-support@gmail.com",
            "label": 1
        }
    ]

    safe_samples = [
        {
            "subject": "Weekly Project Sync - Agenda & Notes for Thursday",
            "body": "Hi Team, Here is the agenda for our weekly sync scheduled for Thursday at 10 AM. We will review Q3 milestones, user feedback, and software architecture updates. Please review the attached document before the call. Best regards, Sarah.",
            "sender": "sarah.jenkins@company.com",
            "label": 0
        },
        {
            "subject": "Your Monthly Bank Statement is Now Available online",
            "body": "Dear Valued Customer, Your monthly e-statement for account ending in 4821 is now available. Please log in to your official online banking mobile app or official portal at https://www.chase.com to view your statement safely.",
            "sender": "no-reply@chase.com",
            "label": 0
        },
        {
            "subject": "GitHub: Security advisory notification for your repository",
            "body": "We found a potential security vulnerability in your repository dependencies. Dependabot has opened a pull request to bump lodash to version 4.17.21. View details on your repository pull requests tab at https://github.com/org/repo/pulls",
            "sender": "notifications@github.com",
            "label": 0
        },
        {
            "subject": "Dinner plans this weekend?",
            "body": "Hey Alex! Hope you are having a great week. Are we still on for dinner this Saturday at 7 PM? Let me know if that restaurant on main street works for you!",
            "sender": "mike.davidson@gmail.com",
            "label": 0
        },
        {
            "subject": "Invoice #2024-108 for Graphic Design Services",
            "body": "Hi Robert, Attached is the invoice for the brand identity design work completed last week. Payment terms are net 30 days. Thank you for your business! Best, Dave Miller Studio.",
            "sender": "dave@davemillerdesign.com",
            "label": 0
        },
        {
            "subject": "IT Department Scheduled System Maintenance - Sunday 2 AM",
            "body": "Please be advised that our internal VPN and server infrastructure will undergo scheduled maintenance on Sunday between 2:00 AM and 4:00 AM EST. Internal services may be briefly unavailable during this window.",
            "sender": "it-helpdesk@internal-corp.com",
            "label": 0
        },
        {
            "subject": "Flight Confirmation & Boarding Pass - SF to NYC",
            "body": "Your flight reservation with Delta Air Lines has been confirmed. Flight DL482 departs San Francisco (SFO) at 8:30 AM on Oct 14th. You can check in 24 hours prior via the official Delta app or https://www.delta.com",
            "sender": "ticket-receipt@delta.com",
            "label": 0
        },
        {
            "subject": "Team Lunch Photos & Birthday Celebration",
            "body": "Thanks everyone for coming to Mark's birthday lunch today! I uploaded all the photos to our shared Google Drive folder. Have a wonderful weekend!",
            "sender": "jessica.m@company.com",
            "label": 0
        },
        {
            "subject": "Quarterly Financial Performance Overview & Q4 Forecast",
            "body": "Attached is the Q3 financial summary report approved by the board of directors. Revenues grew by 14% year-over-year driven by cloud subscription sales. The full report can be accessed on our corporate intranet portal.",
            "sender": "finance-dept@corporate.org",
            "label": 0
        },
        {
            "subject": "Welcome to Python Data Science Newsletter #42",
            "body": "In this issue: New features in Scikit-Learn 1.5, optimizing NumPy memory usage, and building robust Machine Learning pipelines. Read the full article on our engineering blog at https://datascience-weekly.org",
            "sender": "editor@datascience-weekly.org",
            "label": 0
        }
    ]

    # Expand dataset with procedural variations for robust training (~400 samples)
    data = []
    np.random.seed(42)

    # Replicate base templates with varied phrasing
    for _ in range(25):
        for item in phishing_samples:
            s_subj = item['subject']
            s_body = item['body']
            s_sender = item['sender']
            
            # Subtle random augmentation
            if np.random.rand() > 0.5:
                s_subj = s_subj.replace("URGENT", "ACTION REQUIRED").replace("Suspended", "Locked")
            if np.random.rand() > 0.5:
                s_body += " Click immediately to retain your privilege!"
            
            data.append({
                "subject": s_subj,
                "body": s_body,
                "sender": s_sender,
                "label": 1
            })

        for item in safe_samples:
            s_subj = item['subject']
            s_body = item['body']
            s_sender = item['sender']

            if np.random.rand() > 0.5:
                s_body += " Feel free to reach out if you have any questions."

            data.append({
                "subject": s_subj,
                "body": s_body,
                "sender": s_sender,
                "label": 0
            })

    return pd.DataFrame(data)

# --- Model Trainer & Pipeline Manager ---
class PhishingModelPipeline:
    def __init__(self):
        self.vectorizer = TfidfVectorizer(max_features=500, ngram_range=(1, 2), stop_words='english')
        self.handcrafted_extractor = HandcraftedFeatureExtractor()
        self.scaler = StandardScaler()
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.is_trained = False
        self.metrics = {}

    def _extract_text_for_tfidf(self, df):
        return [f"{row['subject']} {row['body']}" for _, row in df.iterrows()]

    def _extract_dict_for_handcrafted(self, df):
        return df[['subject', 'body', 'sender']].to_dict(orient='records')

    def fit_and_evaluate(self, df):
        y = df['label'].values
        text_data = self._extract_text_for_tfidf(df)
        dict_data = self._extract_dict_for_handcrafted(df)

        # 1. Fit TF-IDF Vectorizer
        tfidf_feats = self.vectorizer.fit_transform(text_data).toarray()
        
        # 2. Fit Handcrafted Features & Scale
        hc_feats = self.handcrafted_extractor.fit_transform(dict_data)
        hc_scaled = self.scaler.fit_transform(hc_feats)

        # 3. Combine Features
        X_combined = np.hstack([tfidf_feats, hc_scaled])

        # 4. Train-Test Split
        X_train, X_test, y_train, y_test = train_test_split(
            X_combined, y, test_size=0.25, random_state=42, stratify=y
        )

        # 5. Benchmark Classifiers
        models = {
            'Random Forest': RandomForestClassifier(n_estimators=100, random_state=42),
            'Logistic Regression': LogisticRegression(max_iter=500, random_state=42),
            'Multinomial Naive Bayes': MultinomialNB(),
            'Support Vector Machine': SVC(probability=True, random_state=42),
            'Gradient Boosting': GradientBoostingClassifier(random_state=42)
        }

        algorithm_comparison = []
        best_acc = 0.0
        best_model_name = 'Random Forest'

        for name, clf in models.items():
            if name == 'Multinomial Naive Bayes':
                # Naive bayes needs non-negative values
                hc_min_max = hc_feats  # raw non-negative counts
                X_comb_nb = np.hstack([tfidf_feats, hc_min_max])
                X_tr, X_te, y_tr, y_te = train_test_split(X_comb_nb, y, test_size=0.25, random_state=42, stratify=y)
                clf.fit(X_tr, y_tr)
                preds = clf.predict(X_te)
            else:
                clf.fit(X_train, y_train)
                preds = clf.predict(X_test)

            acc = accuracy_score(y_test, preds)
            prec = precision_score(y_test, preds, zero_division=0)
            rec = recall_score(y_test, preds, zero_division=0)
            f1 = f1_score(y_test, preds, zero_division=0)

            algorithm_comparison.append({
                'algorithm': name,
                'accuracy': round(float(acc), 4),
                'precision': round(float(prec), 4),
                'recall': round(float(rec), 4),
                'f1_score': round(float(f1), 4)
            })

            if acc > best_acc:
                best_acc = acc
                best_model_name = name

        # Select primary model (Random Forest)
        self.model = models['Random Forest']
        self.model.fit(X_train, y_train)
        y_pred = self.model.predict(X_test)
        y_proba = self.model.predict_proba(X_test)[:, 1]

        # Calculate metrics
        acc = accuracy_score(y_test, y_pred)
        prec = precision_score(y_test, y_pred, zero_division=0)
        rec = recall_score(y_test, y_pred, zero_division=0)
        f1 = f1_score(y_test, y_pred, zero_division=0)

        cm = confusion_matrix(y_test, y_pred)
        tn, fp, fn, tp = cm.ravel()

        fpr, tpr, thresholds = roc_curve(y_test, y_proba)
        roc_auc = auc(fpr, tpr)

        # Feature Importance Analysis
        hc_feature_names = [
            'URL Count', 'IP in URL', 'Shortened URL', 'Suspicious TLD',
            'Urgent Keywords', 'Phishing Keywords', 'Uppercase Ratio',
            'Exclamation Count', 'Has HTML', 'Spoofed Sender'
        ]
        
        # Combine TFIDF terms and handcrafted feature names
        tfidf_feature_names = [f"tfidf: '{w}'" for w in self.vectorizer.get_feature_names_out()]
        all_feature_names = tfidf_feature_names + hc_feature_names

        importances = self.model.feature_importances_
        sorted_indices = np.argsort(importances)[::-1][:15]

        top_features = [
            {
                'feature': all_feature_names[i],
                'importance': round(float(importances[i]), 4)
            }
            for i in sorted_indices
        ]

        self.is_trained = True
        self.metrics = {
            'accuracy': round(float(acc), 4),
            'precision': round(float(prec), 4),
            'recall': round(float(rec), 4),
            'f1_score': round(float(f1), 4),
            'confusion_matrix': {
                'tn': int(tn),
                'fp': int(fp),
                'fn': int(fn),
                'tp': int(tp),
                'matrix': [[int(tn), int(fp)], [int(fn), int(tp)]]
            },
            'roc_curve': {
                'fpr': [round(float(val), 4) for val in fpr[::max(1, len(fpr)//20)]],
                'tpr': [round(float(val), 4) for val in tpr[::max(1, len(tpr)//20)]],
                'auc': round(float(roc_auc), 4)
            },
            'top_features': top_features,
            'algorithm_comparison': algorithm_comparison,
            'total_samples': len(df),
            'phishing_count': int(sum(y == 1)),
            'safe_count': int(sum(y == 0))
        }

        return self.metrics

    def predict_email(self, subject, body, sender="", urls=None):
        if not self.is_trained:
            raise ValueError("Model has not been trained yet.")

        full_text = f"{subject} {body}"
        if urls is None:
            urls = extract_urls(full_text)

        # Vectorize text
        tfidf_feat = self.vectorizer.transform([full_text]).toarray()

        # Handcrafted features
        dict_data = [{'subject': subject, 'body': body, 'sender': sender, 'urls': urls}]
        hc_feat = self.handcrafted_extractor.transform(dict_data)
        hc_scaled = self.scaler.transform(hc_feat)

        X_input = np.hstack([tfidf_feat, hc_scaled])

        proba = self.model.predict_proba(X_input)[0]
        prediction_class = int(np.argmax(proba))
        phishing_prob = float(proba[1])
        safe_prob = float(proba[0])

        # Feature indicators for detailed explanation
        feats_dict = extract_email_features(subject, body, sender, urls)

        risk_indicators = []
        if feats_dict['has_ip_in_url']:
            risk_indicators.append("IP address host found in link URL")
        if feats_dict['has_shortened_url']:
            risk_indicators.append("Shortened link service detected (e.g. bit.ly/tinyurl)")
        if feats_dict['suspicious_tld_count'] > 0:
            risk_indicators.append(f"Suspicious top-level domain count: {feats_dict['suspicious_tld_count']}")
        if feats_dict['urgent_keyword_count'] > 0:
            risk_indicators.append(f"Urgent tone phrasing detected ({feats_dict['urgent_keyword_count']} instances)")
        if feats_dict['phishing_keyword_count'] > 0:
            risk_indicators.append(f"Sensitive target keywords present ({feats_dict['phishing_keyword_count']} instances)")
        if feats_dict['is_free_domain_sender']:
            risk_indicators.append("Sender uses free email provider while posing as corporate entity")
        if feats_dict['uppercase_ratio'] > 0.15:
            risk_indicators.append(f"High uppercase letter ratio ({int(feats_dict['uppercase_ratio']*100)}%)")

        result_label = "Phishing" if prediction_class == 1 else "Safe"

        return {
            'label': result_label,
            'is_phishing': prediction_class == 1,
            'phishing_probability': round(phishing_prob, 4),
            'safe_probability': round(safe_prob, 4),
            'risk_score': round(phishing_prob * 100, 1),
            'extracted_urls': urls,
            'features': feats_dict,
            'risk_indicators': risk_indicators
        }

    def save(self, file_path):
        data_to_save = {
            'vectorizer': self.vectorizer,
            'handcrafted_extractor': self.handcrafted_extractor,
            'scaler': self.scaler,
            'model': self.model,
            'is_trained': self.is_trained,
            'metrics': self.metrics
        }
        joblib.dump(data_to_save, file_path)

    @classmethod
    def load(cls, file_path):
        instance = cls()
        data = joblib.load(file_path)
        instance.vectorizer = data['vectorizer']
        instance.handcrafted_extractor = data['handcrafted_extractor']
        instance.scaler = data['scaler']
        instance.model = data['model']
        instance.is_trained = data['is_trained']
        instance.metrics = data['metrics']
        return instance


# Helper function to get or create trained pipeline instance
def get_trained_pipeline(model_path="backend/model.joblib"):
    os.makedirs(os.path.dirname(model_path), exist_ok=True)
    if os.path.exists(model_path):
        try:
            return PhishingModelPipeline.load(model_path)
        except Exception as e:
            print(f"Loading failed ({e}), retraining model...")
    
    print("Training new Phishing Email Detection Model with Scikit-learn...")
    df = generate_dataset()
    pipeline = PhishingModelPipeline()
    pipeline.fit_and_evaluate(df)
    pipeline.save(model_path)
    print(f"Model saved successfully to {model_path}")
    return pipeline

if __name__ == "__main__":
    import sys
    pipeline = get_trained_pipeline()
    print("\n--- Model Metrics ---")
    print(f"Accuracy: {pipeline.metrics['accuracy']*100:.2f}%")
    print(f"Precision: {pipeline.metrics['precision']*100:.2f}%")
    print(f"Recall: {pipeline.metrics['recall']*100:.2f}%")
    print(f"F1 Score: {pipeline.metrics['f1_score']*100:.2f}%")
    print(f"Confusion Matrix (TN, FP, FN, TP): {pipeline.metrics['confusion_matrix']}")

    # Test sample prediction
    sample_subj = "URGENT: Verify your account immediately!"
    sample_body = "Your PayPal account access has been restricted. Visit http://192.168.1.55/verify to confirm password."
    res = pipeline.predict_email(sample_subj, sample_body, "support-paypal@gmail.com")
    print("\n--- Sample Prediction ---")
    print(f"Subject: {sample_subj}")
    print(f"Result: {res['label']} (Risk Score: {res['risk_score']}%)")
    print(f"Risk Indicators: {res['risk_indicators']}")
