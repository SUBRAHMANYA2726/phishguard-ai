from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from phishing_detector import get_trained_pipeline, generate_dataset, PhishingModelPipeline

app = Flask(__name__)
CORS(app)  # Enable cross-origin resource sharing for frontend integration

@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

# Initialize model pipeline on server startup
pipeline = get_trained_pipeline("backend/model.joblib")

@app.route('/api/status', methods=['GET'])
def get_status():
    return jsonify({
        'status': 'online',
        'model_trained': pipeline.is_trained,
        'framework': 'Scikit-Learn (RandomForest, TF-IDF, Handcrafted URL/Text Features)'
    })

@app.route('/api/metrics', methods=['GET'])
def get_metrics():
    if not pipeline.is_trained:
        return jsonify({'error': 'Model not trained'}), 400
    return jsonify(pipeline.metrics)

@app.route('/api/predict', methods=['POST'])
def predict_email():
    data = request.get_json(force=True)
    if not data:
        return jsonify({'error': 'No input data provided'}), 400

    subject = data.get('subject', '')
    body = data.get('body', '')
    sender = data.get('sender', '')
    urls = data.get('urls', None)

    if not subject and not body:
        return jsonify({'error': 'Subject or email body is required'}), 400

    result = pipeline.predict_email(subject, body, sender, urls)
    return jsonify(result)

@app.route('/api/batch-predict', methods=['POST'])
def batch_predict():
    data = request.get_json(force=True)
    emails = data.get('emails', [])
    if not emails:
        return jsonify({'error': 'No emails array provided'}), 400

    results = []
    for item in emails:
        subj = item.get('subject', '')
        body = item.get('body', '')
        sender = item.get('sender', '')
        urls = item.get('urls', None)
        res = pipeline.predict_email(subj, body, sender, urls)
        results.append({
            'subject': subj,
            'sender': sender,
            'result': res
        })
    
    phishing_count = sum(1 for r in results if r['result']['is_phishing'])
    safe_count = len(results) - phishing_count

    return jsonify({
        'results': results,
        'total': len(results),
        'phishing_count': phishing_count,
        'safe_count': safe_count
    })

@app.route('/api/samples', methods=['GET'])
def get_samples():
    samples = [
        {
            "id": 1,
            "title": "PayPal Account Suspension Scam",
            "type": "Phishing",
            "sender": "support-paypal-alert@gmail.com",
            "subject": "URGENT: Your PayPal Account Has Been Suspended",
            "body": "Dear Customer, We detected unusual activity on your PayPal account. Your account has been temporarily restricted. Please verify your identity immediately by clicking here: http://192.168.1.45/paypal-login/verify.php or visiting http://bit.ly/payp-secure-update. Failure to confirm within 24 hours will result in permanent termination.",
            "description": "Urgent tone, IP host URL, shortened URL, free email domain spoofing."
        },
        {
            "id": 2,
            "title": "Microsoft Office 365 Password Harvest",
            "type": "Phishing",
            "sender": "no-reply-microsoft@office-alert.top",
            "subject": "Security Alert: Unauthorized Access Attempt Detected",
            "body": "Critical Security Notification! Someone tried to log into your Microsoft Office 365 account from an unrecognized location in Eastern Europe. Please update your password immediately at http://office365-security-update.xyz/login to secure your files.",
            "description": "Suspicious TLD (.xyz, .top), credential harvesting prompt."
        },
        {
            "id": 3,
            "title": "Netflix Subscription Renewal Fraud",
            "type": "Phishing",
            "sender": "billing-netflix@mail.com",
            "subject": "Action Required: Your Netflix Subscription Payment Failed",
            "body": "Your payment for Netflix failed this month. To avoid immediate service disruption, please verify your credit card details on our secure portal: http://tinyurl.com/netflix-renew-card. Update password and billing info now!",
            "description": "Financial lure, URL shortener, urgent payment call-to-action."
        },
        {
            "id": 4,
            "title": "Official GitHub Security Advisory",
            "type": "Safe",
            "sender": "notifications@github.com",
            "subject": "GitHub: Security advisory notification for your repository",
            "body": "We found a potential security vulnerability in your repository dependencies. Dependabot has opened a pull request to bump lodash to version 4.17.21. View details on your repository pull requests tab at https://github.com/org/repo/pulls",
            "description": "Official sender domain, trusted HTTPS link, standard automated phrasing."
        },
        {
            "id": 5,
            "title": "Corporate Weekly Meeting Sync",
            "type": "Safe",
            "sender": "sarah.jenkins@company.com",
            "subject": "Weekly Project Sync - Agenda & Notes for Thursday",
            "body": "Hi Team, Here is the agenda for our weekly sync scheduled for Thursday at 10 AM. We will review Q3 milestones, user feedback, and software architecture updates. Please review the attached document before the call. Best regards, Sarah.",
            "description": "Internal business email, normal conversational tone, no suspicious links."
        },
        {
            "id": 6,
            "title": "Legitimate Bank E-Statement Alert",
            "type": "Safe",
            "sender": "no-reply@chase.com",
            "subject": "Your Monthly Bank Statement is Now Available online",
            "body": "Dear Valued Customer, Your monthly e-statement for account ending in 4821 is now available. Please log in to your official online banking mobile app or official portal at https://www.chase.com to view your statement safely.",
            "description": "Verified corporate domain, official website URL link, non-panic tone."
        }
    ]
    return jsonify(samples)

@app.route('/api/retrain', methods=['POST'])
def retrain_model():
    global pipeline
    df = generate_dataset()
    new_pipeline = PhishingModelPipeline()
    metrics = new_pipeline.fit_and_evaluate(df)
    new_pipeline.save("backend/model.joblib")
    pipeline = new_pipeline
    return jsonify({
        'message': 'Model retrained and saved successfully!',
        'metrics': metrics
    })

if __name__ == '__main__':
    print("Starting Flask Phishing Detection API on port 5000...")
    app.run(host='127.0.0.1', port=5000, debug=True)
