import React from "react";
import TrainingComponent from './training-component.jsx';
import './styles/training-section.css';

export default function TrainingSection() {
  return (
    <div className = "training-section">
        <h1>Requires Training</h1>
        <div className="grey-divider"></div>
        <TrainingComponent
        employeeName={"Tony Stark"}
        trainingType={"Suit Flying"}
        dateRequested={"12/07/24"}/>
        <TrainingComponent
        employeeName={"Bruce Banner"}
        trainingType={"Chemistry"}
        dateRequested={"12/10/04"}/>
        <TrainingComponent
        employeeName={"Martyn Brundle"}
        trainingType={"Driving"}
        dateRequested={"11/08/24"}/>

    </div>
  );
}