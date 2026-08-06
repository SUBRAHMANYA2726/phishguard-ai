import React from 'react';
import { Database, RefreshCw, Layers, ShieldAlert, ShieldCheck } from 'lucide-react';

export default function DatasetExplorer({ metrics, samples, onRetrain, retraining }) {
  if (!metrics) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Top Banner */}
      <div className="glass-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#f8fafc', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={22} color="#06b6d4" />
            Dataset & Feature Engineering Control Center
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            Synthetic & Benchmark email dataset trained with Scikit-Learn TF-IDF Vectorizer
          </p>
        </div>

        <button
          onClick={onRetrain}
          disabled={retraining}
          className="btn btn-primary"
        >
          <RefreshCw className={retraining ? "animate-spin" : ""} size={18} />
          <span>{retraining ? "Retraining Model..." : "Retrain Scikit-Learn Model"}</span>
        </button>
      </div>

      {/* Dataset Statistics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
        <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '12px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' }}>
            <Layers size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' }}>Total Email Corpus</div>
            <div className="font-mono" style={{ fontSize: '1.6rem', fontWeight: '800', color: '#f8fafc' }}>
              {metrics.total_samples || 500}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Balanced multi-feature emails</div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '12px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.15)', color: '#ef4444' }}>
            <ShieldAlert size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' }}>Phishing Class Count</div>
            <div className="font-mono" style={{ fontSize: '1.6rem', fontWeight: '800', color: '#f87171' }}>
              {metrics.phishing_count || 250}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Label: 1 (Malicious / Phish)</div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '12px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
            <ShieldCheck size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' }}>Safe / Legitimate Class Count</div>
            <div className="font-mono" style={{ fontSize: '1.6rem', fontWeight: '800', color: '#34d399' }}>
              {metrics.safe_count || 250}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Label: 0 (Legitimate Email)</div>
          </div>
        </div>
      </div>

      {/* Benchmark Samples Table */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#f8fafc', marginBottom: '16px' }}>
          Sample Benchmark Dataset Records
        </h4>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: '#94a3b8', textTransform: 'uppercase', fontSize: '0.75rem' }}>
                <th style={{ padding: '10px' }}>Type</th>
                <th style={{ padding: '10px' }}>Title & Description</th>
                <th style={{ padding: '10px' }}>Sender</th>
                <th style={{ padding: '10px' }}>Subject</th>
              </tr>
            </thead>
            <tbody>
              {samples && samples.map((s) => (
                <tr key={s.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)' }}>
                  <td style={{ padding: '12px 10px' }}>
                    <span className={s.type === 'Phishing' ? 'badge-phishing' : 'badge-safe'} style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' }}>
                      {s.type}
                    </span>
                  </td>
                  <td style={{ padding: '12px 10px' }}>
                    <div style={{ fontWeight: '700', color: '#f8fafc' }}>{s.title}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{s.description}</div>
                  </td>
                  <td className="font-mono" style={{ padding: '12px 10px', color: '#06b6d4', fontSize: '0.78rem' }}>
                    {s.sender}
                  </td>
                  <td style={{ padding: '12px 10px', color: '#cbd5e1' }}>
                    {s.subject}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
