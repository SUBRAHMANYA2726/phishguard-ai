import unittest
import numpy as np
from phishing_detector import PhishingModelPipeline, generate_dataset, extract_email_features

class TestPhishingDetector(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.df = generate_dataset()
        cls.pipeline = PhishingModelPipeline()
        cls.metrics = cls.pipeline.fit_and_evaluate(cls.df)

    def test_dataset_generation(self):
        self.assertGreater(len(self.df), 100)
        self.assertIn('subject', self.df.columns)
        self.assertIn('body', self.df.columns)
        self.assertIn('label', self.df.columns)

    def test_feature_extraction(self):
        subj = "URGENT: Verify your account"
        body = "Click here http://192.168.1.1/login or http://bit.ly/test"
        sender = "support-bank@gmail.com"
        feats = extract_email_features(subj, body, sender)
        
        self.assertEqual(feats['has_ip_in_url'], 1)
        self.assertEqual(feats['has_shortened_url'], 1)
        self.assertGreater(feats['urgent_keyword_count'], 0)
        self.assertEqual(feats['is_free_domain_sender'], 1)

    def test_model_accuracy(self):
        accuracy = self.metrics['accuracy']
        self.assertGreaterEqual(accuracy, 0.90, "Model accuracy should be at least 90%")

    def test_confusion_matrix_structure(self):
        cm = self.metrics['confusion_matrix']
        self.assertIn('tn', cm)
        self.assertIn('fp', cm)
        self.assertIn('fn', cm)
        self.assertIn('tp', cm)
        self.assertIn('matrix', cm)
        self.assertEqual(len(cm['matrix']), 2)
        self.assertEqual(len(cm['matrix'][0]), 2)

    def test_phishing_prediction(self):
        res = self.pipeline.predict_email(
            subject="URGENT SECURITY WARNING: Update Password Now",
            body="Someone accessed your bank account. Go to http://192.168.1.1/bank to verify immediately!",
            sender="alert-bank@gmail.com"
        )
        self.assertTrue(res['is_phishing'])
        self.assertEqual(res['label'], "Phishing")
        self.assertGreater(res['risk_score'], 50.0)

    def test_safe_prediction(self):
        res = self.pipeline.predict_email(
            subject="Team Sync Notes & Agenda",
            body="Hi team, here is the agenda for our Thursday sync meeting. Best, John",
            sender="john.smith@company.com"
        )
        self.assertFalse(res['is_phishing'])
        self.assertEqual(res['label'], "Safe")
        self.assertLess(res['risk_score'], 50.0)

if __name__ == '__main__':
    unittest.main()
