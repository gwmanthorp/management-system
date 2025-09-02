import React, { useState } from 'react';
import { Button } from 'react-bootstrap';
import BasicModal from './basic-modal'; // Import BasicModal
import "./styles/task-modal.css"

const TaskModal = ({ onAddTask }) => {
  const [show, setShow] = useState(false); // State to manage modal visibility
  const [title, setTitle] = useState(''); // State to manage title
  const [description, setDescription] = useState(''); // State to manage description
  const [hours, setHours] = useState(''); // State to manage hours
  const [dueDate, setDueDate] = useState(''); // State to manage due date
  const [assignedTo, setAssignedTo] = useState(''); // State to manage assigned to
  const [errorMessage, setErrorMessage] = useState('');

  const handleClose = () => {
    setErrorMessage('');
    setShow(false);
    setAssignedTo('');
    setTitle('');
    setDescription('');
    setHours('');
    setDueDate('');
    setErrorMessage('');
  };

  const handleShow = () => setShow(true);

  const handleSave = () => {
    if (title.trim() && description.trim() && hours.trim() && dueDate.trim()) {
      onAddTask(assignedTo.trim() || "Unassigned", title.trim(), hours.trim());
      handleClose(); // Close modal and reset fields
    } else {
      setErrorMessage("Error, Not All Info Inputted");
    }
  };

  return (
    <>
      <Button className="addTaskButton" onClick={handleShow}>+</Button>
      <BasicModal show={show} handleClose={handleClose} handleUpload={handleSave} title="Create New Task">
        {errorMessage && <p className="text-danger">{errorMessage}</p>}
        <input
          type="text"
          placeholder="Add Title..."
          value={title}
          className="form-control titleInput"
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Assigned To..."
          value={assignedTo}
          className="taskBoxStyle"
          onChange={(e) => setAssignedTo(e.target.value)}
          required
        />
        <textarea
          rows={3}
          placeholder="Enter task description..."
          value={description}
          className="form-control"
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Enter hours..."
          className="taskBoxStyle time"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          required
        />
        <input
          type="date"
          placeholder="Enter due date..."
          className="taskBoxStyle time"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />
      </BasicModal>
    </>
  );
};

export default TaskModal;