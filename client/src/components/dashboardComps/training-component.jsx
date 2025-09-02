import React from "react";
import './styles/training-component.css';

export default function TrainingSection({ employeeName, dateRequested, trainingType }) {
    return (
        <div className="training-component">
            <label class="container">
                <input
                    className="check-box"
                    type="checkbox"
                />
                <span class="checkmark"></span>
            </label>
            <div className="training-details">
                <h3 id="employeeName">{employeeName}</h3>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <p id="trainingType">{trainingType} Training</p>
                    <p id="dateRequested">{dateRequested}</p>
                </div>
            </div>

        </div>
    );
}