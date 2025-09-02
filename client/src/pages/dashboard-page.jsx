import React, { useEffect, useState } from 'react';
import HorizontalBarChart from "../components/dashboardComps/project-percentage-chart";
import DraggableTaskChart from '../components/dashboardComps/task-assigning-chart';
import TrainingSection from '../components/dashboardComps/training-section';
import UrgentTasks from '../components/dashboardComps/urgent-tasks';
import './styles/dashboard-page.css'
import TasksModal from '../components/modals/task-modal';


const DashboardPage = () => {

    const [actualData, setActualData] = useState([]);
    const [projectedData, setProjectedData] = useState([]);
    const [chartLabels, setChartLabels] = useState([]);
    const [taskData, setTaskData] = useState({});

    useEffect(() => {
        //simulate getting data from a server
        const fetchData = async () => {
            //data for HorizontalBarChart (project progress chart)
            const actual = [50, 55, 75, 75, 70, 70]; //actual percentage of tasks done
            const projected = [60, 50, 70, 80, 85, 75]; //projected percentage of tasks complete

            const labels = ['Project 0', 'Project 1', 'Project 2', 'Project 3', 'Project 4', 'Project 5']; //project names
            setActualData(actual);
            setProjectedData(projected);
            setChartLabels(labels);

            //get task data from local storage or use simulated task data for task reassigning chart
            const storedTaskData = localStorage.getItem('taskData');
            const initialTaskData = storedTaskData ? JSON.parse(storedTaskData) : {
                Sam: [{ 'Task 1': 5 }, { 'Task 2': 11 }, { 'Task 3': 7 }],
                Jonah: [{ 'Task 4': 5 }, { 'Task 5': 5 }],
                George: [{ 'Task 6': 4 }, { 'Task 7': 4 }],
                Chris: [{ 'Task 8': 4 }, { 'Task 9': 4 }],
                Anousheh: [{ 'Task 10': 4 }, { 'Task 11': 4 }],
                Dom: [{ 'Task 12': 3 }, { 'Task 13': 8 }],
                Freya: [{ 'Task 14': 5 }, { 'Task 15': 5 }],
                Unassigned: [{ 'Task 16': 7 }, { 'Task 17': 3 }]
            };
            setTaskData(initialTaskData);
        };

        fetchData();
    }, []);

    const updateTaskData = (newTaskData) => {
        setTaskData(newTaskData);
        //save new task data to local storage
        localStorage.setItem('taskData', JSON.stringify(newTaskData));
    };

    //add a new task to taskData
    const addNewTask = (employeeName, taskName, taskDuration) => {
        const updatedTaskData = { ...taskData }; //copy taskData
        
        //if employee not already in taskData add them
        if (!updatedTaskData[employeeName]) {
            updatedTaskData[employeeName] = [];
        }

        //add the new task to the employees data
        updatedTaskData[employeeName].push({ [taskName]: taskDuration });

        //update taskData
        updateTaskData(updatedTaskData);
    };

    return (
        <div >
            <div className="dashboard-body">
                <div className='dashboard-section'>
                    <div className="project-header">
                        <h1>Project Percentages</h1>
                        <div className="key-wrapper">
                            <div className="key-row"><div className="projected-project-circle"></div>Projected Schedule</div>
                            <div className="key-row"><div className="ahead-project-circle"></div>Ahead of Schedule</div>
                            <div className="key-row"><div className="behind-project-circle" ></div>Behind Schedule</div>
                        </div>
                    </div>

                    <HorizontalBarChart
                        actualData={actualData}
                        projectedData={projectedData}
                        chartLabels={chartLabels}
                    />
                </div>

                <div className='dashboard-section'>
                    <div className="workload-section">
                        <div className="workload-header">
                            <h1>Workload</h1>
                            <div className="workload-key">
                                <div className="gradient-circle"></div>
                                <p># of Tasks</p>
                            </div>
                        </div>
                        <div className="workload-reassign-tasks">
                            <p>Drag and drop tasks to reassign them</p>
                        </div>

                        <div className="workload-chart-headers">
                            <p className="workload-subhead">Employee</p>
                            <p className="workload-subhead">Task Comparison</p>
                        </div>

                        <DraggableTaskChart className="drag-chart" taskData={taskData} onUpdateTaskData={updateTaskData} />
                    </div>
                </div>
                <div className='dashboard-section'><TrainingSection /></div>
                <div className='dashboard-section'><UrgentTasks /></div>
                
            </div>
            <TasksModal onAddTask={addNewTask} />
        </div>

    );
};

export default DashboardPage;
