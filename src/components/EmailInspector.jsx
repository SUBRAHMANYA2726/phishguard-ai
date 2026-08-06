import React, { useState, useEffect } from 'react';
import { ShieldAlert, ShieldCheck, Search, Send, AlertTriangle, Link2, Sparkles, User, Mail, FileText, CheckCircle } from 'lucide-react';

export default function EmailInspector({ samples, onAnalyze, loading }) {
  const [subject, setSubject] = useState('');
  const [sender, setSender] = useState('');
  const [body, setBody] = useState('');
  const [result, setResult] = useState(null);

  // Load initial preset sample if available
  useEffect(() => {
    if (samples && samples.length > 0 && !subject) {
      handleSelectSample(samples[0]);
    }
  }, [samples]);

  const handleSelectSample = (sample) => {
    setSubject(sample.subject);
    setSender(sample.sender);
    setBody(sample.body);
    setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subject && !body) return;
    
    const res = await onAnalyze({ subject, sender, body });
    if (res) {
      setResult(res);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '24px' }}>
      
      {/* Input & Form Column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Preset Sampler */}
        <div className="glass-card" style={{ padding: '18px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '0.85rem', fontWeight: '700', color: '#818cf8' }}>
            <Sparkles size={16} />
            <span>Preset Benchmark Email Samples (1-Click Test)</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {samples && samples.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectSample(s)}
                className="btn btn-secondary"
                style={{
                  fontSize: '0.78rem',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  borderColor: s.type === 'Phishing' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)',
                  background: s.type === 'Phishing' ? 'rgba(239, 68, 68, 0.08)' : 'rgba(16, 185, 129, 0.08)',
                  color: s.type === 'Phishing' ? '#f87171' : '#34d399'
                }}
              >
                {s.type === 'Phishing' ? '🚨 ' : '🛡️ '} {s.title}
              </button>
            ))}
          </div>
        </div>

        {/* Email Editor Form */}
        <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f8fafc' }}>
              Email Inspector & Scikit-Learn Feature Extractor
            </h3>
            <span className="font-mono" style={{ fontSize: '0.75rem', color: '#64748b' }}>
              Text & URL Analyzer
            </span>
          </div>

          {/* Sender */}
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: '600', color: '#94a3b8', marginBottom: '6px' }}>
              <User size={14} /> Sender Address
            </label>
            <input
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              placeholder="e.g. support-paypal@gmail.com"
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '8px',
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid var(--border-color)',
                color: '#f8fafc',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9rem'
              }}
            />
          </div>

          {/* Subject */}
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: '600', color: '#94a3b8', marginBottom: '6px' }}>
              <Mail size={14} /> Subject Line
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. URGENT: Your Account Has Been Suspended"
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '8px',
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid var(--border-color)',
                color: '#f8fafc',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9rem'
              }}
            />
          </div>

          {/* Body */}
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: '600', color: '#94a3b8', marginBottom: '6px' }}>
              <FileText size={14} /> Email Body Content
            </label>
            <textarea
              rows={7}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Paste raw email body here, including embedded links like http://bit.ly/login..."
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '8px',
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid var(--border-color)',
                color: '#f8fafc',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.88rem',
                resize: 'vertical'
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
            <button
              type="button"
              onClick={() => { setSubject(''); setSender(''); setBody(''); setResult(null); }}
              className="btn btn-secondary"
            >
              Clear
            </button>

            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? <Search className="animate-spin" size={18} /> : <Send size={18} />}
              <span>{loading ? 'Analyzing Email...' : 'Classify Email'}</span>
            </button>
          </div>
        </form>

      </div>

      {/* Analysis Results Column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {result ? (
          <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Header Badge */}
            <div style={{ textAlign: 'center', padding: '16px', borderRadius: '14px', background: result.is_phishing ? 'rgba(239, 68, 68, 0.12)' : 'rgba(16, 185, 129, 0.12)', border: result.is_phishing ? '1px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(16, 185, 129, 0.4)' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                {result.is_phishing ? <ShieldAlert size={32} color="#ef4444" /> : <ShieldCheck size={32} color="#10b981" />}
                <span style={{ fontSize: '1.4rem', fontWeight: '800', color: result.is_phishing ? '#ef4444' : '#10b981' }}>
                  {result.is_phishing ? 'PHISHING DETECTED' : 'SAFE EMAIL'}
                </span>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                Classification by Scikit-Learn Random Forest Pipeline
              </div>
            </div>

            {/* Risk Gauge Dial */}
            <div style={{ textTransform: 'center', textAlign: 'center' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: '600', color: '#94a3b8', marginBottom: '8px' }}>
                TOTAL THREAT RISK SCORE
              </div>
              <div className="font-mono" style={{ fontSize: '2.5rem', fontWeight: '900', color: result.is_phishing ? '#ef4444' : '#10b981' }}>
                {result.risk_score}%
              </div>

              {/* Progress bar */}
              <div style={{ height: '8px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '4px', marginTop: '10px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${result.risk_score}%`,
                  background: result.is_phishing ? 'linear-gradient(90deg, #f59e0b, #ef4444)' : 'linear-gradient(90deg, #3b82f6, #10b981)',
                  borderRadius: '4px',
                  transition: 'width 0.5s ease-in-out'
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginTop: '6px' }}>
                <span>Safe (0%)</span>
                <span>Moderate (50%)</span>
                <span>Critical Phish (100%)</span>
              </div>
            </div>

            {/* Probability Breakdown */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ padding: '12px', borderRadius: '10px', background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.2)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Phishing Confidence</div>
                <div className="font-mono" style={{ fontSize: '1.2rem', fontWeight: '700', color: '#f87171', marginTop: '2px' }}>
                  {(result.phishing_probability * 100).toFixed(1)}%
                </div>
              </div>
              <div style={{ padding: '12px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Legitimate Confidence</div>
                <div className="font-mono" style={{ fontSize: '1.2rem', fontWeight: '700', color: '#34d399', marginTop: '2px' }}>
                  {(result.safe_probability * 100).toFixed(1)}%
                </div>
              </div>
            </div>

            {/* Extracted Trigger Warnings */}
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#f8fafc', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertTriangle size={16} color="#f59e0b" />
                <span>Extracted Threat Indicators ({result.risk_indicators.length})</span>
              </div>
              {result.risk_indicators.length === 0 ? (
                <div style={{ fontSize: '0.8rem', color: '#34d399', display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(16, 185, 129, 0.08)', padding: '10px 14px', borderRadius: '8px' }}>
                  <CheckCircle size={16} /> No suspicious indicators or URL threats identified.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {result.risk_indicators.map((ind, idx) => (
                    <div key={idx} style={{ fontSize: '0.8rem', color: '#f87171', background: 'rgba(239, 68, 68, 0.08)', padding: '8px 12px', borderRadius: '8px', borderLeft: '3px solid #ef4444' }}>
                      ⚠️ {ind}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Extracted URLs */}
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#f8fafc', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Link2 size={16} color="#06b6d4" />
                <span>Extracted Hyperlinks ({result.extracted_urls.length})</span>
              </div>
              {result.extracted_urls.length === 0 ? (
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>No URLs found in email content.</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {result.extracted_urls.map((url, idx) => (
                    <div key={idx} className="font-mono" style={{ fontSize: '0.75rem', color: '#06b6d4', background: 'rgba(6, 182, 212, 0.08)', padding: '6px 10px', borderRadius: '6px', wordBreak: 'break-all', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
                      🔗 {url}
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        ) : (
          <div className="glass-card" style={{ padding: '40px 24px', textAlign: 'center', color: '#64748b', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '380px' }}>
            <Search size={48} style={{ opacity: 0.4, marginBottom: '16px', color: '#6366f1' }} />
            <div style={{ fontSize: '1rem', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
              Ready to Inspect Email
            </div>
            <div style={{ fontSize: '0.85rem', color: '#64748b', maxWidth: '280px' }}>
              Fill in the subject, body, or select a preset sample to view instant Scikit-Learn classification & feature extraction.
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
