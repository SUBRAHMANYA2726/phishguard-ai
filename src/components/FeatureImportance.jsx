import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function FeatureImportance({ topFeatures }) {
  if (!topFeatures || topFeatures.length === 0) return null;

  const labels = topFeatures.map(f => f.feature);
  const importances = topFeatures.map(f => f.importance);

  const data = {
    labels: labels,
    datasets: [
      {
        label: 'Feature Importance Score',
        data: importances,
        backgroundColor: 'rgba(6, 182, 212, 0.65)',
        borderColor: '#06b6d4',
        borderWidth: 1,
        borderRadius: 6
      }
    ]
  };

  const options = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => ` Importance: ${(context.raw * 100).toFixed(2)}%`
        }
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Gini Importance Score',
          color: '#94a3b8'
        },
        ticks: { color: '#64748b' },
        grid: { color: 'rgba(255, 255, 255, 0.05)' }
      },
      y: {
        ticks: { color: '#cbd5e1', font: { family: 'JetBrains Mono', size: 11 } },
        grid: { display: false }
      }
    }
  };

  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f8fafc', marginBottom: '2px' }}>
          Top Feature Importances (Gini Index)
        </h3>
        <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
          Influence weight of textual n-grams & handcrafted URL features in Scikit-Learn Random Forest
        </p>
      </div>
      <div style={{ height: '260px' }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
