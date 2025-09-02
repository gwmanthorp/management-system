import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import './styles/add-category-modal.css';

const BasicModal = ({ show, handleClose, handleUpload, title, children}) => {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {children}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleUpload}>
          Upload
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default BasicModal;
