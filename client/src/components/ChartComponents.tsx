import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Chart color scheme
const chartColors = {
  primary: '#3b82f6',
  secondary: '#06b6d4',
  accent: '#8b5cf6',
  danger: '#ef4444',
  success: '#10b981',
  warning: '#f59e0b',
  pink: '#ec4899',
  lime: '#84cc16',
};

const defaultOptions: any = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: true,
      labels: {
        color: '#e2e8f0',
        font: { size: 12, weight: 'normal' as const },
        padding: 15,
        usePointStyle: true,
      },
    },
    tooltip: {
      backgroundColor: 'rgba(15, 23, 42, 0.95)',
      titleColor: '#f1f5f9',
      bodyColor: '#cbd5e1',
      borderColor: '#334155',
      borderWidth: 1,
      padding: 12,
      displayColors: true,
      callbacks: {
        label: function (context: any) {
          let label = context.dataset.label || '';
          if (label) {
            label += ': ';
          }
          if (typeof context.parsed.y === 'number') {
            label += context.parsed.y.toLocaleString();
          } else {
            label += context.parsed;
          }
          return label;
        },
      },
    },
  },
  scales: {
    x: {
      grid: { color: 'rgba(51, 65, 85, 0.2)', drawBorder: false },
      ticks: { color: '#94a3b8', font: { size: 11 } },
    },
    y: {
      grid: { color: 'rgba(51, 65, 85, 0.2)', drawBorder: false },
      ticks: { color: '#94a3b8', font: { size: 11 } },
    },
  },
};

// ============================================
// GLOBAL REGION CHARTS
// ============================================

export function GlobalAttackGrowthChart() {
  const data = {
    labels: ['2020', '2021', '2022', '2023', '2024'],
    datasets: [
      {
        label: 'Total Cyberattack Incidents',
        data: [1236000, 2144000, 3847000, 5896000, 7856000],
        borderColor: chartColors.secondary,
        backgroundColor: 'rgba(6, 182, 212, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: chartColors.secondary,
        pointBorderColor: '#0f172a',
        pointBorderWidth: 2,
        pointHoverRadius: 7,
      },
    ],
  };

  const options: any = {
    ...defaultOptions,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Global Cyberattack Growth (2020-2024)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
    scales: {
      ...defaultOptions.scales,
      y: {
        ...defaultOptions.scales.y,
        beginAtZero: true,
        ticks: {
          ...defaultOptions.scales.y.ticks,
          callback: function (value: any) {
            if (value >= 1000000) {
              return (value / 1000000).toFixed(1) + 'M';
            } else if (value >= 1000) {
              return (value / 1000).toFixed(0) + 'K';
            }
            return value;
          },
        },
      },
    },
  };

  return <Line data={data} options={options} />;
}

export function GlobalAttackTypesChart() {
  const data = {
    labels: ['Phishing', 'Ransomware', 'Data Breach', 'Malware', 'DDoS', 'Social Eng.', 'Other'],
    datasets: [
      {
        label: 'Incidents',
        data: [3142400, 1571200, 1178400, 942720, 471360, 393120, 156640],
        backgroundColor: [
          chartColors.primary,
          chartColors.secondary,
          chartColors.accent,
          chartColors.danger,
          chartColors.success,
          chartColors.warning,
          chartColors.pink,
        ],
        borderColor: '#1e293b',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Attack Types Distribution (2024)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
  };

  return <Doughnut data={data} options={options} />;
}

export function GlobalRansomwareChart() {
  const data = {
    labels: ['2020', '2021', '2022', '2023', '2024'],
    datasets: [
      {
        label: 'Ransomware Incidents',
        data: [345, 682, 1429, 2847, 4512],
        backgroundColor: chartColors.danger,
        borderColor: chartColors.danger,
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Ransomware Escalation (1,208% Growth)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
    scales: {
      ...defaultOptions.scales,
      y: {
        ...defaultOptions.scales.y,
        beginAtZero: true,
      },
    },
  };

  return <Bar data={data} options={options} />;
}

export function GlobalIndustryTargetsChart() {
  const data = {
    labels: ['Healthcare', 'Finance', 'Retail', 'Technology', 'Government', 'Manufacturing', 'Education', 'Utilities'],
    datasets: [
      {
        label: 'Incidents',
        data: [2345, 1956, 1840, 1602, 1240, 986, 756, 524],
        backgroundColor: chartColors.primary,
        borderColor: chartColors.primary,
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    indexAxis: 'y' as const,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Industry-Specific Attack Targets (2024)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
  };

  return <Bar data={data} options={options} />;
}

// ============================================
// ARAB REGION CHARTS
// ============================================

export function ArabAttackGrowthChart() {
  const data = {
    labels: ['2020', '2021', '2022', '2023', '2024'],
    datasets: [
      {
        label: 'Reported Incidents',
        data: [320, 568, 825, 1094, 1156],
        borderColor: chartColors.success,
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: chartColors.success,
        pointBorderColor: '#0f172a',
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Arab Region Cyberattack Growth (261% Increase)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
  };

  return <Line data={data} options={options} />;
}

export function ArabThreatTypesChart() {
  const data = {
    labels: ['Phishing', 'Ransomware', 'APT/State-Sponsored', 'Data Breach', 'Malware', 'DDoS'],
    datasets: [
      {
        label: 'Incidents',
        data: [485, 252, 174, 116, 69, 60],
        backgroundColor: [
          chartColors.primary,
          chartColors.danger,
          chartColors.accent,
          chartColors.secondary,
          chartColors.warning,
          chartColors.pink,
        ],
        borderColor: '#1e293b',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Threat Types in Arab Region (2024)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
  };

  return <Pie data={data} options={options} />;
}

export function ArabCountriesIncidentsChart() {
  const data = {
    labels: ['Saudi Arabia', 'UAE', 'Egypt', 'Jordan', 'Kuwait', 'Qatar', 'Bahrain', 'Oman'],
    datasets: [
      {
        label: 'Reported Incidents',
        data: [286, 242, 198, 156, 134, 89, 40, 31],
        backgroundColor: chartColors.warning,
        borderColor: chartColors.warning,
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    indexAxis: 'y' as const,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Cyber Incidents by Arab Country (2024)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
  };

  return <Bar data={data} options={options} />;
}

// ============================================
// JORDAN CHARTS
// ============================================

export function JordanAttackGrowthChart() {
  const data = {
    labels: ['2020', '2021', '2022', '2023', '2024'],
    datasets: [
      {
        label: 'Reported Incidents',
        data: [89, 124, 142, 149, 156],
        borderColor: chartColors.pink,
        backgroundColor: 'rgba(236, 72, 153, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: chartColors.pink,
        pointBorderColor: '#0f172a',
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Cyberattack Incidents in Jordan (75% Growth)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
  };

  return <Line data={data} options={options} />;
}

export function JordanThreatTypesChart() {
  const data = {
    labels: ['Phishing', 'Malware', 'Social Engineering', 'DDoS', 'Data Breach', 'Other'],
    datasets: [
      {
        label: 'Incidents',
        data: [58, 39, 28, 19, 8, 4],
        backgroundColor: [
          chartColors.primary,
          chartColors.danger,
          chartColors.accent,
          chartColors.warning,
          chartColors.secondary,
          chartColors.success,
        ],
        borderColor: '#1e293b',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Cyber Threat Types in Jordan (2024)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
  };

  return <Doughnut data={data} options={options} />;
}

export function JordanSectorTargetsChart() {
  const data = {
    labels: ['Banking', 'Telecom', 'Government', 'Healthcare', 'Education'],
    datasets: [
      {
        label: 'Incidents',
        data: [52, 38, 32, 21, 13],
        backgroundColor: chartColors.accent,
        borderColor: chartColors.accent,
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Most Targeted Sectors in Jordan (2024)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
  };

  return <Bar data={data} options={options} />;
}

export function JordanRansomwareChart() {
  const data = {
    labels: ['2020', '2021', '2022', '2023', '2024'],
    datasets: [
      {
        label: 'Ransomware Incidents',
        data: [8, 12, 14, 17, 19],
        borderColor: chartColors.danger,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: chartColors.danger,
        pointBorderColor: '#0f172a',
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Ransomware Incidents in Jordan (138% Growth)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
  };

  return <Line data={data} options={options} />;
}

export function JordanIncidentResponseChart() {
  const data = {
    labels: ['Government', 'Telecom', 'Banking', 'Healthcare', 'Education', 'Private Sector'],
    datasets: [
      {
        label: 'Response Time (hours)',
        data: [4, 6, 6, 8, 12, 16],
        backgroundColor: chartColors.lime,
        borderColor: chartColors.lime,
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    indexAxis: 'y' as const,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Incident Response Time in Jordan',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
  };

  return <Bar data={data} options={options} />;
}

export function JordanVulnerabilitySourcesChart() {
  const data = {
    labels: ['Weak Passwords', 'Unpatched Software', 'Lack of 2FA', 'Misconfigured Systems', 'Employee Negligence'],
    datasets: [
      {
        label: 'Vulnerabilities',
        data: [43, 40, 32, 23, 18],
        backgroundColor: [
          chartColors.danger,
          chartColors.warning,
          chartColors.accent,
          chartColors.primary,
          chartColors.secondary,
        ],
        borderColor: '#1e293b',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Top Vulnerability Sources in Jordan (2024)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
  };

  return <Pie data={data} options={options} />;
}

export function JordanAwarenessChart() {
  const data = {
    labels: ['IT Professionals', 'Gov. Employees', 'Banking/Finance', 'Healthcare', 'Business Owners', 'General Public', 'Students'],
    datasets: [
      {
        label: 'Awareness %',
        data: [85, 72, 68, 52, 44, 38, 34],
        backgroundColor: chartColors.success,
        borderColor: chartColors.success,
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    ...defaultOptions,
    plugins: {
      ...defaultOptions.plugins,
      title: {
        display: true,
        text: 'Cybersecurity Awareness in Jordan (2024)',
        color: '#f1f5f9',
        font: { size: 14, weight: 'bold' as const },
        padding: 15,
      },
    },
    scales: {
      ...defaultOptions.scales,
      y: {
        ...defaultOptions.scales.y,
        beginAtZero: true,
        max: 100,
      },
    },
  };

  return <Bar data={data} options={options} />;
}
