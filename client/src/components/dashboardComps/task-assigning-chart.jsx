import React, { useState, useRef, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import "./styles/task-assigning-chart.css"

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);


/*
const taskData = {
                Sam: [{ 'Task 1': 5 }, { 'Task 2': 11 }, { 'Task 3': 7 }],
                Jonah: [{ 'Task 4': 5 }, { 'Task 5': 5 }],
                George: [{ 'Task 6': 4 }, { 'Task 7': 4 }],
                Unallocated: [{ 'Task 8': 3 }, { 'Task 9': 8 }]
            };
*/


// Helper function to generate progressively darker shades of yellow
const getProgressivelyDarkerYellow = (taskIndex, totalTasks) => {
  const r = 255; // Red stays at maximum for a yellow hue
  const g = 255 - Math.floor((taskIndex / (totalTasks - 1)) * 155); // Gradually reduce green from 255 to 100
  const b = 0; // Blue stays at 0 for yellow shades
  const a = 1; // Full opacity
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

// Update the generateTaskData function to use progressively darker shades of yellow across all tasks
const generateTaskData = (taskData) => {
  const users = Object.keys(taskData);
  let totalTaskIndex = 0; // To track the task index across all users
  const taskMap = new Map(); 
  const totalTasks = Object.values(taskData).reduce((sum, userTasks) => sum + userTasks.length, 0); // Total number of tasks

  users.forEach((user) => {
    taskData[user].forEach((task) => {
      const taskName = Object.keys(task)[0];
      const hours = task[taskName];

      if (!taskMap.has(taskName)) {
        // Initialize the task data array with zeros and progressively darker yellow across all tasks
        taskMap.set(
          taskName, 
          { 
            label: taskName, 
            data: Array(users.length).fill(0), 
            backgroundColor: getProgressivelyDarkerYellow(totalTaskIndex, totalTasks) 
          }
        );
        totalTaskIndex++; 
      }

      // Set the hours for the respective user position
      taskMap.get(taskName).data[users.indexOf(user)] = hours;
    });
  });

  return { tasks: Array.from(taskMap.values()), users };
};


const DraggableTaskChart = ({ taskData, onUpdateTaskData }) => {
  const chartRef = useRef(null);
  const [draggedBar, setDraggedBar] = useState(null);
  const [data, setData] = useState([]);
  const [labels, setLabels] = useState([]);

  const maxBarValue = 65; // Fixed maximum value for the bar length

  const chartOptions = {
    indexAxis: 'y', // Makes the chart horizontal
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        // text: 'Drag and Drop Bar Sections (Horizontal)',
      },
      tooltip: {
        callbacks: {
          label: function(tooltipItem) {
            const dataset = data[tooltipItem.datasetIndex];
            const taskName = dataset.label; // Task name
            const hours = dataset.data[tooltipItem.dataIndex]; // Hours for that user
            const userName = labels[tooltipItem.dataIndex]; // Username for the index
  
            // Customize tooltip content
            return `${taskName} - ${hours} hours assigned to ${userName}`;
          }
        }
      },
      legend: {
        display: false,
      },
    },
   
    scales: {
      x: {
        stacked: true,
        max: maxBarValue, // Set fixed max value for the bars
        grid: {
          display: false,
        },
        ticks: {
          display: false,
    
        },
         display: false,
      },
      y: {
        stacked: true,
        grid: {
          display: false,
        },
        // ticks: {
        //   display: false,
        // },
        // display: false,
      },
    },
    onHover: (event, chartElement) => {
      event.native.target.style.cursor = chartElement.length ? 'grab' : 'default';
    },
  };
  

  useEffect(() => {
      const { tasks, users } = generateTaskData(taskData);
      setData(tasks);
      setLabels(users);
  }, [taskData]); // Re-run this effect whenever taskData changes

  const chartData = {
    labels: labels,
    datasets: data,
  };

  const getElementAtEvent = (event) => {
    const chartInstance = chartRef.current;
    if (!chartInstance) return null;
    const elements = chartInstance.getElementsAtEventForMode(event, 'nearest', { intersect: true }, true);
    return elements[0] || null;
  };

  const handleMouseDown = (event) => {
    const element = getElementAtEvent(event);
    if (element) {
      const { datasetIndex: taskIndex, index: empIndex } = element;
      setDraggedBar({ taskIndex, empIndex });
    }
  };

  const handleMouseUp = (event) => {
    const element = getElementAtEvent(event);

    if (!draggedBar) return; // If no bar is currently being dragged, return

    const { taskIndex: fromTaskIndex, empIndex: fromEmpIndex } = draggedBar;
    let toEmpIndex, toTaskIndex;

    toTaskIndex = fromTaskIndex;

    if (element) {
      // If the drop is on another bar
      toEmpIndex = element.index; // The new employee index
    } else {
      // Dropping in an empty area, calculate where to drop
      const mousePosition = event.nativeEvent;
      const chartInstance = chartRef.current;
      const yValue = chartInstance.scales.y.getValueForPixel(mousePosition.offsetY);
      toEmpIndex = Math.round(yValue);

      if (toEmpIndex < 0 || toEmpIndex >= data[0].data.length) {
        setDraggedBar(null);
        return; // Invalid drop position, exit
      }
    }

    // Avoid swapping a bar with itself
    if (fromEmpIndex === toEmpIndex) {
      setDraggedBar(null);
      return;
    }

    const newData = [...data];
    const draggedValue = newData[fromTaskIndex].data[fromEmpIndex];

    // Remove the section from its original position
    newData[fromTaskIndex].data[fromEmpIndex] = 0; // Clear the original position

    // Set the new position of the task
    newData[toTaskIndex].data[toEmpIndex] = draggedValue; // Assign dragged value to new position

    // Update the chart data
    setData(newData);

    const newTaskData = { ...taskData };
    const fromUser = labels[fromEmpIndex];
    const toUser = labels[toEmpIndex];
    const taskName = newData[fromTaskIndex].label;

    const taskToMove = newTaskData[fromUser].find((task) => task.hasOwnProperty(taskName));
    newTaskData[fromUser] = newTaskData[fromUser].filter((task) => !task.hasOwnProperty(taskName));

    newTaskData[toUser] = [...newTaskData[toUser], taskToMove];
    onUpdateTaskData(newTaskData);

    // Clear the dragged bar state
    setDraggedBar(null);
  };

  return (
    <div>
      <Bar
        className="bar"
        ref={chartRef}
        data={chartData}
        options={chartOptions}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      />
    </div>
  );
};

export default DraggableTaskChart;

