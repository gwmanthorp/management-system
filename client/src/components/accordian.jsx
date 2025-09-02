import React from "react";
import "./styles/accordian.css";
import calendarIcon from "../assets/calendarIcon.svg";
import stopwatchIcon from "../assets/stopwatchIcon.svg";
import CustomButton from "./custom-button";

const Accordian = ({
  id,
  completed,
  handleCheckboxChange,
  title,
  desc,
  projectTitle = "",
  hoursNeeded = 0,
  dueDate = "",
  requestTraining = null
}) => {
  const headingId = `heading${id}`;
  const collapseId = `collapse${id}`;
  const isTask = projectTitle !== "" || hoursNeeded !== 0 || dueDate !== "";

  return (
    <div className="accordion-item ">
      <h2 className="accordion-header checkbox-accordion" id={headingId}>
        <label class="container">
          <input
            className="check-box"
            type="checkbox"
            checked={completed}
            onChange={() => handleCheckboxChange(id)}
            onClick={(e) => e.stopPropagation()}
          />
          <span class="checkmark"></span>
        </label>
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#${collapseId}`}
          aria-expanded="false"
          aria-controls={collapseId}
        >
          <div className="vertical-wrapper">
            <h1 className="">{title}</h1>
            {isTask && (
              <span >
                <small className="text-muted">
                  <div>Project: {projectTitle}  </div>
                  <div><img className="accordion-icon" alt="due date" src={calendarIcon}></img> {dueDate} </div>
                  <div><img className="accordion-icon" alt="hours" src={stopwatchIcon}></img> {hoursNeeded} hours</div>
                </small>
              </span>
            )}
            {/*Below gives a preview of the task desciprtion to the user
            however we need to program hide the preview upon accordion expand
            we have left it commented out for now as the hiding functionality 
            is not there yet  
            We have left the CSS in accordion.css so if the div is to be replaced 
            in the future, the styling does not need to be re-written */}
            
            {/* <div className ="desc-preview">
              <div className ="whiteFade"></div>
              <p>{desc}</p>
            </div> */}

            
          </div>

        </button>
      </h2>

      <div
        id={collapseId}
        className="accordion-collapse collapse"
        aria-labelledby={headingId}
        data-bs-parent="#accordionExample"
      >
        <div className="accordion-body">
          <p>{desc}</p>
          {requestTraining && (
              <CustomButton text="Request Training" onClick={() => alert(requestTraining)} />
            )}
        </div>
      </div>
    </div>
  );
};

export default Accordian;
