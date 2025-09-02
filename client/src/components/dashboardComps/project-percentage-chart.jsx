import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);



const HorizontalBarChart = ({ actualData, projectedData, chartLabels }) => {
  // Set the color for actualData based on whether it's on-track or behind
  const backgroundColors = actualData.map((actual, index) =>
    actual >= projectedData[index] ? '#23B83D':'#FF3938' // colours for ahead of projected progress (#138A36) and behind on schedule (#C21E3A)
  );
  

  const data = {
    labels: chartLabels,
    datasets: [
      {
        label: 'Actual Percentage',
        data: actualData,
        backgroundColor: backgroundColors, // Dynamic color based on on-track or behind
        borderWidth: 0,
        borderRadius: 1.5,

      },
      {
        label: 'Projected Percentage',
        data: projectedData,
        backgroundColor: '#F6C113', // Make It All Yellow for projected percentage
        borderWidth: 0,
        borderRadius: 1.5,

      },
    ],
  };

  const options = {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
        text: 'Project Progress (Actual vs Projected)',
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
      },
    },
    // Adjust the bar thickness and spacing
    // barThickness: 45, // Controls the thickness of the bars
    categoryPercentage: 0.7, // Controls the width of the group of bars
    barPercentage: 0.95, // Controls the width of individual bars within the group
  };

  return <Bar data={data} options={options} />;
};

export default HorizontalBarChart;
