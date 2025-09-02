import React, { useState } from 'react';
import BasicModal from './basic-modal'; // Import BasicModal
import AddCategoryModal from './add-category-modal';
import Dropdown from '../dropdown-menu'; // Import Dropdown component
import "./styles/knowledge-system-modal.css";

const KnowledgeModal = ({ onSave, handleAddCategory, categoryOptions }) => {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [technicalLevel, setTechnicalFilter] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [newCategory, setNewCategory] = useState(null);

  const handleCloseModal = () => {
    setShowModal(false);
    // Reset all inputs and close the modal
    setErrorMessage('');
    setTitle('');
    setTechnicalFilter('');
    setCategory('');
    setDescription('');
    setNewCategory(null);
  };

  const handleSaveChanges = () => {
    // Validate fields
    if (!title || !technicalLevel || (!category && !newCategory) || !description) {
      setErrorMessage("All fields are required. Please fill in all fields.");
      return;
    }

    if (newCategory) {
      handleAddCategory(newCategory); // Add new category to list
    }

    const finalCategory = category || newCategory;

    const newPost = {
      id: Date.now(), // unique ID based on current time
      title: title,
      technical: technicalLevel === "Technical",
      topic: finalCategory,
      description: description,
      role: "u" // users & managers can see by default
    };

    // Add new post
    onSave(newPost);

    handleCloseModal();
  };

  const handleNewCategory = (categoryName) => {
    setNewCategory(categoryName);
    setCategory(categoryName); // Automatically select the new category in dropdown
  };

  return (
    <>
      <button type="button" className="addTaskButton" onClick={() => setShowModal(true)}>+</button>
      <BasicModal show={showModal} handleClose={handleCloseModal} handleUpload={handleSaveChanges} title="Add Forum Post">
        {errorMessage && <p className="text-danger">{errorMessage}</p>}
        
        <input 
          type="text" 
          className="form-control titleInput" 
          placeholder="Add Title..." 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required
        />
        
        <Dropdown 
          label=""
          options={["Technical", "Non-Technical"]}
          onChange={(value) => setTechnicalFilter(value)}
          className="knowledgeDrop"
          defaultOptionLabel="Technicality"
          selectedOption={technicalLevel}
        />

        <Dropdown 
          label=""
          options={[...categoryOptions, ...(newCategory ? [newCategory] : [])]} // add new category to the list if it exists
          onChange={(value) => setCategory(value)}
          className="knowledgeDrop"
          defaultOptionLabel="Category"
          selectedOption={category}
        />

        <AddCategoryModal className="addCategoryModalButton" onNewCategory={handleNewCategory} />

        <textarea
          rows={6}
          className="task-description knowledge-description"
          placeholder="Description..." 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          required
        />
      </BasicModal>
    </>
  );
};

export default KnowledgeModal;
