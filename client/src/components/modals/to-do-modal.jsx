import React, { useState } from 'react';
import { Button } from 'react-bootstrap';
import BasicModal from './basic-modal'; // Import BasicModal
import { v4 as uuidv4 } from 'uuid';  
import "./styles/to-do-modal.css"

const TodoModal = ({ onAddToDo, username }) => {
  const [show, setShow] = useState(false); // State to manage modal visibility
  const [inputValue, setInputValue] = useState(''); // State to manage input value
  const [description, setDescription] = useState(''); // State to manage description

  const handleClose = () => {
    setShow(false);
    setInputValue('');
    setDescription('');
  }
  const handleShow = () => setShow(true);

  const handleSave = () => {
    if (inputValue.trim()) {
      const newToDo = {
        id: uuidv4(), //generate new ID for each
        owner: username,
        title: inputValue.trim(),
        desc: description.trim() === "" ? "" : description.trim(),
        completed: false,
      };
      onAddToDo(newToDo); // Call the function passed from parent to add new to-do
      handleClose();
    }
  };

  return (
    <>
      <Button className="addTaskButton" onClick={handleShow}>+</Button>
      <BasicModal show={show} handleClose={handleClose} handleUpload={handleSave} title="Add To-Do Item">
        <input
            type="text"
            className="titleInput"
            placeholder="Add Title"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            required
          />
          <textarea
            rows={6}
            className="form-control"
            placeholder="Description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
      </BasicModal>
    </>
  );
};

export default TodoModal;