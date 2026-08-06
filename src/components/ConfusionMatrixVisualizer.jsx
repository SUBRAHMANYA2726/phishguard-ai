import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, ShieldCheck } from 'lucide-react';

export default function ConfusionMatrixVisualizer({ confusionMatrix }) {
  if (!confusionMatrix) return null;

  const { tn, fp, fn, tp } = confusionMatrix;
  const total = tn + fp + fn + tp || 1;

  const tnPct = ((tn / total) * 100).toFixed(1);
  const fpPct = ((fp / total) * 100).toFixed(1);
  const fnPct = ((fn / total) * 100).toFixed(1);
  const tpPct = ((tp / total) * 100).toFixed(1);

  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#f8fafc', marginBottom: '4px' }}>
            Model Confusion Matrix
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            Evaluation classification distribution on Scikit-Learn test set (N = {total})
          </p>
        </div>
        <span className="font-mono" style={{ fontSize: '0.8rem', padding: '4px 10px', borderRadius: '6px', background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
          2x2 Classification Matrix
        </span>
      </div>

      {/* Grid Container */}
      <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 1fr', gap: '12px', textAlign: 'center' }}>
        
        {/* Header Row */}
        <div></div>
        <div style={{ fontWeight: '700', color: '#10b981', fontSize: '0.9rem', padding: '8px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px' }}>
          Predicted SAFE
        </div>
        <div style={{ fontWeight: '700', color: '#ef4444', fontSize: '0.9rem', padding: '8px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>
          Predicted PHISHING
        </div>

        {/* Row 1: Actual Safe */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', color: '#10b981', fontSize: '0.85rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px', padding: '12px 6px' }}>
          Actual SAFE
        </div>

        {/* True Negative Cell */}
        <div className="matrix-cell-tn" style={{ borderRadius: '12px', padding: '20px 12px', transition: 'all 0.2s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: '#10b981', marginBottom: '6px' }}>
            <ShieldCheck size={20} />
            <span style={{ fontWeight: '800', fontSize: '1.4rem' }}>{tn}</span>
          </div>
          <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#34d399' }}>True Negative (TN)</div>
          <div className="font-mono" style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>
            {tnPct}% of sample
          </div>
          <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '6px' }}>Correctly flagged Safe</div>
        </div>

        {/* False Positive Cell */}
        <div className="matrix-cell-fp" style={{ borderRadius: '12px', padding: '20px 12px', transition: 'all 0.2s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: '#f59e0b', marginBottom: '6px' }}>
            <AlertTriangle size={20} />
            <span style={{ fontWeight: '800', fontSize: '1.4rem' }}>{fp}</span>
          </div>
          <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#fbbf24' }}>False Positive (FP)</div>
          <div className="font-mono" style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>
            {fpPct}% of sample
          </div>
          <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '6px' }}>Safe email flagged Phishing</div>
        </div>

        {/* Row 2: Actual Phishing */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', color: '#ef4444', fontSize: '0.85rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px', padding: '12px 6px' }}>
          Actual PHISHING
        </div>

        {/* False Negative Cell */}
        <div className="matrix-cell-fn" style={{ borderRadius: '12px', padding: '20px 12px', transition: 'all 0.2s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: '#c084fc', marginBottom: '6px' }}>
            <XCircle size={20} />
            <span style={{ fontWeight: '800', fontSize: '1.4rem' }}>{fn}</span>
          </div>
          <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#c084fc' }}>False Negative (FN)</div>
          <div className="font-mono" style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>
            {fnPct}% of sample
          </div>
          <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '6px' }}>Phishing missed as Safe</div>
        </div>

        {/* True Positive Cell */}
        <div className="matrix-cell-tp" style={{ borderRadius: '12px', padding: '20px 12px', transition: 'all 0.2s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: '#ef4444', marginBottom: '6px' }}>
            <CheckCircle2 size={20} />
            <span style={{ fontWeight: '800', fontSize: '1.4rem' }}>{tp}</span>
          </div>
          <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#f87171' }}>True Positive (TP)</div>
          <div className="font-mono" style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>
            {tpPct}% of sample
          </div>
          <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '6px' }}>Correctly caught Phishing</div>
        </div>
      </div>
    </div>
  );
}
