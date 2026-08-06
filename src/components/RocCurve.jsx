import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function RocCurve({ rocData }) {
  if (!rocData) return null;

  const { fpr, tpr, auc } = rocData;

  const data = {
    labels: fpr,
    datasets: [
      {
        label: `ROC Curve (AUC = ${auc})`,
        data: tpr,
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.15)',
        borderWidth: 3,
        fill: true,
        tension: 0.3,
        pointBackgroundColor: '#818cf8',
        pointRadius: 4
      },
      {
        label: 'Random Guess Line (AUC = 0.50)',
        data: fpr,
        borderColor: 'rgba(148, 163, 184, 0.4)',
        borderWidth: 2,
        borderDash: [5, 5],
        pointRadius: 0,
        fill: false
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#cbd5e1',
          font: {
            family: 'Plus Jakarta Sans',
            size: 12
          }
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.dataset.label}: ${context.raw}`
        }
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'False Positive Rate (FPR)',
          color: '#94a3b8'
        },
        ticks: { color: '#64748b' },
        grid: { color: 'rgba(255, 255, 255, 0.05)' }
      },
      y: {
        title: {
          display: true,
          text: 'True Positive Rate (TPR / Recall)',
          color: '#94a3b8'
        },
        ticks: { color: '#64748b' },
        grid: { color: 'rgba(255, 255, 255, 0.05)' }
      }
    }
  };

  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f8fafc', marginBottom: '2px' }}>
            Receiver Operating Characteristic (ROC)
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            Trade-off between True Positive Rate vs False Positive Rate
          </p>
        </div>
        <div className="font-mono" style={{ fontSize: '0.85rem', fontWeight: '700', padding: '6px 12px', borderRadius: '8px', background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
          AUC = {auc}
        </div>
      </div>
      <div style={{ height: '260px' }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
