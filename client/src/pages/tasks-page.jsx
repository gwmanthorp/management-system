import React from 'react';
import { useUser } from '../context/UserContext';
import TaskWindow from '../components/taskComps/tasks-window';
import ToDoWindow from '../components/taskComps/to-do-window';
import "./styles/tasks-page.css";


const TasksPage = () => {
    //retrieve username
    const { username } = useUser();

    return (
        <div>
            <div className ="page-wrapper">
                <div className="section-wrapper1">
                    <h1 className="taskSectionHeader">Your Tasks</h1>
                    <TaskWindow username={username} />
                </div>
                <div className="section-wrapper2">
                     <h1 className="taskSectionHeader">To-Do</h1>
                    <ToDoWindow username={username} />
                </div>
            </div>
        </div>
    );
};

export default TasksPage;

