import React from 'react';
import { Target, CheckSquare, RefreshCw, Award, Layers } from 'lucide-react';

export default function MetricCards({ metrics }) {
  if (!metrics) return null;

  const cards = [
    {
      title: "Model Accuracy",
      value: `${(metrics.accuracy * 100).toFixed(1)}%`,
      sub: "Correct total classifications",
      icon: Target,
      color: "#6366f1",
      glow: "rgba(99, 102, 241, 0.4)",
      pct: metrics.accuracy * 100
    },
    {
      title: "Precision",
      value: `${(metrics.precision * 100).toFixed(1)}%`,
      sub: "Exactness of Phishing alerts",
      icon: CheckSquare,
      color: "#06b6d4",
      glow: "rgba(6, 182, 212, 0.4)",
      pct: metrics.precision * 100
    },
    {
      title: "Recall / Sensitivity",
      value: `${(metrics.recall * 100).toFixed(1)}%`,
      sub: "Phishing threats caught",
      icon: RefreshCw,
      color: "#10b981",
      glow: "rgba(16, 185, 129, 0.4)",
      pct: metrics.recall * 100
    },
    {
      title: "F1 Score",
      value: `${(metrics.f1_score * 100).toFixed(1)}%`,
      sub: "Harmonic mean balance",
      icon: Award,
      color: "#f59e0b",
      glow: "rgba(245, 158, 11, 0.4)",
      pct: metrics.f1_score * 100
    }
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div key={idx} className="glass-card" style={{ padding: '20px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {card.title}
                </span>
                <div className="font-mono" style={{ fontSize: '1.8rem', fontWeight: '800', color: '#f8fafc', margin: '8px 0 4px 0' }}>
                  {card.value}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  {card.sub}
                </div>
              </div>
              
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: `${card.color}15`,
                border: `1px solid ${card.color}40`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: card.color,
                boxShadow: `0 0 15px ${card.glow}`
              }}>
                <Icon size={22} />
              </div>
            </div>

            {/* Progress line */}
            <div style={{ height: '4px', width: '100%', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '2px', marginTop: '16px', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: `${card.pct}%`,
                background: card.color,
                boxShadow: `0 0 8px ${card.color}`
              }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
