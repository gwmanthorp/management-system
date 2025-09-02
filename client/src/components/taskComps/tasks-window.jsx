import React, { useState, useEffect } from "react";
import importTasks from "../../data/tasks.json";
import projects from "../../data/projects.json";
import Accordion from "../accordian";


const TaskWindow = ({ username }) => {
  // If local storage empty, set it to base JSON data in tasks
  const initializeTaskList = () => {
    if (!localStorage.getItem('taskList')) {
      localStorage.setItem('taskList', JSON.stringify(importTasks));
    }
  }
  initializeTaskList();

  // Get tasks from local storage and filter them by username
  const storedTasks = JSON.parse(localStorage.getItem('taskList'));
  const [tasks, setTasks] = useState(storedTasks.filter((task) => task.assignedTo === username));
  const [openAccordion, setOpenAccordion] = useState(null);

  // Every time tasks updates, update the local storage (checkox ticked)
  useEffect(() => {
    initializeTaskList();
    const allTasks = localStorage.getItem('taskList') ? JSON.parse(localStorage.getItem('taskList')) : importTasks;
    const updatedTasks = allTasks.map(task => {
      const matchingTask = tasks.find(t => t.id === task.id);
      return matchingTask || task;
    });
    localStorage.setItem('taskList', JSON.stringify(updatedTasks));
  }, [tasks]);

  // Searches the JSON for the title of the project using its ID
  const getProjectTitle = (projectId) => {
    const project = projects.find((proj) => proj.projectId === projectId);
    return project ? project.title : "Unknown Project";
  };

  // WHen checkbox clicked this runs and changes state of completion (triggers useEffect)
  const handleCheckboxChange = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const toggleAccordion = (taskId) => {
    setOpenAccordion(openAccordion === taskId ? null : taskId);
  };

  return (
    <div>
      <div className="accordion" id="accordionExample">
        {tasks.map((task) => (
          <Accordion
            key={task.id}
            id={task.id}
            completed={task.completed}
            handleCheckboxChange={handleCheckboxChange}
            title={task.title}
            desc={task.desc}
            projectTitle={getProjectTitle(task.projectId)}
            hoursNeeded={task.hoursNeeded}
            dueDate={task.dueDate}
            requestTraining={"Requested training for: " + getProjectTitle(task.projectId)}
            isOpen={openAccordion === task.id}
            toggleAccordion={() => toggleAccordion(task.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskWindow;
