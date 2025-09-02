import React, { useState, useEffect } from "react";
import importToDoList from "../../data/to-do-list.json";
import TodoModal from "../modals/to-do-modal";
import Accordion from "../accordian";

const ToDoWindow = ({ username }) => {
  // If local storage empty, set it to base JSON data in toDoList 
  const getToDoList = () => {
    try {
      const storedData = localStorage.getItem('toDoList');
      if (!storedData) {
        localStorage.setItem('toDoList', JSON.stringify(importToDoList));
        return importToDoList;
      }
      return JSON.parse(storedData);
    } catch (error) {
      console.error('Error handling toDoList from localStorage:', error);
      localStorage.setItem('toDoList', JSON.stringify(importToDoList));
      return importToDoList;
    }
  }

  // Get toDoList from local storage and filter it by username
  const storedToDoList = getToDoList();
  const [toDoList, setToDoList] = useState(storedToDoList.filter((toDoItem) => toDoItem.owner === username));
  const [openAccordion, setOpenAccordion] = useState(null);

  // Every time toDoList updates, update the local storage (checkbox ticked or new toDo added)
  useEffect(() => {
    const allTodos = getToDoList();
    const updatedTodos = allTodos.map(todo => {
      const matchingTodo = toDoList.find(t => t.id === todo.id);
      return matchingTodo || todo;
    });
    localStorage.setItem('toDoList', JSON.stringify(updatedTodos));
  }, [toDoList]);

  // When checkbox selected this runs and changes completion status (triggers useEffect)
  const handleCheckboxChange = (toDoId) => {
    setToDoList((prevToDoList) =>
      prevToDoList.map((toDo) =>
        toDo.id === toDoId ? { ...toDo, completed: !toDo.completed } : toDo
      )
    );
  };

  const toggleAccordion = (toDoId) => {
    setOpenAccordion(openAccordion === toDoId ? null : toDoId);
  };

  // When new toDo added this runs and adds it to the list (triggers useEffect)
  const handleAddToDo = (newToDo) => {
    setToDoList((prevToDoList) => [
      ...prevToDoList,
      { ...newToDo, owner: username }
    ]);

    // Update local storage with the new to-do
    const updatedToDoList = [...getToDoList(), newToDo];
    localStorage.setItem('toDoList', JSON.stringify(updatedToDoList));
  };

  return (
    <div>
      <TodoModal onAddToDo={handleAddToDo} username={username} />
      <div className="accordion" id="accordionExample">
        {toDoList.map((toDo, index) => (
          <Accordion
            key={toDo.id}
            id={toDo.id}
            completed={toDo.completed}
            handleCheckboxChange={handleCheckboxChange}
            title={toDo.title}
            desc={toDo.desc}
            index={index}
            isOpen={openAccordion === toDo.id}
            toggleAccordion={() => toggleAccordion(toDo.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ToDoWindow;
