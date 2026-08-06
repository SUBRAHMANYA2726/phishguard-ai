import React from 'react';
import { Cpu, CheckCircle } from 'lucide-react';

export default function ModelComparison({ algorithms }) {
  if (!algorithms || algorithms.length === 0) return null;

  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
        <Cpu size={22} color="#818cf8" />
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f8fafc' }}>
            Scikit-Learn Classifier Algorithm Comparison
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            Evaluated on identical test split dataset
          </p>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '12px 16px' }}>Algorithm Name</th>
              <th style={{ padding: '12px 16px' }}>Accuracy</th>
              <th style={{ padding: '12px 16px' }}>Precision</th>
              <th style={{ padding: '12px 16px' }}>Recall</th>
              <th style={{ padding: '12px 16px' }}>F1 Score</th>
              <th style={{ padding: '12px 16px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {algorithms.map((algo, idx) => {
              const isBest = idx === 0 || algo.algorithm === 'Random Forest';
              return (
                <tr key={idx} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)', background: isBest ? 'rgba(99, 102, 241, 0.06)' : 'transparent' }}>
                  <td style={{ padding: '14px 16px', fontWeight: '700', color: '#f8fafc' }}>
                    {algo.algorithm}
                  </td>
                  <td className="font-mono" style={{ padding: '14px 16px', color: '#60a5fa', fontWeight: '600' }}>
                    {(algo.accuracy * 100).toFixed(1)}%
                  </td>
                  <td className="font-mono" style={{ padding: '14px 16px', color: '#06b6d4' }}>
                    {(algo.precision * 100).toFixed(1)}%
                  </td>
                  <td className="font-mono" style={{ padding: '14px 16px', color: '#34d399' }}>
                    {(algo.recall * 100).toFixed(1)}%
                  </td>
                  <td className="font-mono" style={{ padding: '14px 16px', color: '#fbbf24', fontWeight: '700' }}>
                    {(algo.f1_score * 100).toFixed(1)}%
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    {isBest ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: '700', padding: '4px 8px', borderRadius: '6px', background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', border: '1px solid rgba(99, 102, 241, 0.4)' }}>
                        <CheckCircle size={12} /> Selected Model
                      </span>
                    ) : (
                      <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Benchmark</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
