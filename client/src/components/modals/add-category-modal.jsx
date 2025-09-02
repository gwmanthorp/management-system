import React, { useState } from "react";
import BasicModal from './basic-modal'; // Import BasicModal
import './styles/add-category-modal.css';

const AddCategoryModal = ({ onNewCategory }) => {
    const [showModal, setShowModal] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleCloseModal = () => {
        setShowModal(false);
        setInputValue('');  // Reset input field
        setErrorMessage('');
    };
    const handleShowModal = () => setShowModal(true);

    const handleSaveChanges = () => {
        if (!inputValue.trim()) {
            setErrorMessage("Category Name is required");
            return;
        }
        
        onNewCategory(inputValue.trim()); // Pass new category back up to InfoPage
        
        handleCloseModal();//close the modal
    };

    return (
        <div>
            <button type="button" className="btn addCategoryButton" onClick={handleShowModal}>
                +
            </button>

            {showModal && (
                <BasicModal show={showModal} handleClose={handleCloseModal} handleUpload={handleSaveChanges} title="Add New Forum Category">
                    {errorMessage && <p className="text-danger">{errorMessage}</p>}
                    <input
                        type="text"
                        className="form-control addCategoryInput"
                        placeholder="Add Category..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                    />
                </BasicModal>
            )}
        </div>
    );
};

export default AddCategoryModal;