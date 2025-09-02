import React from "react";
import line from "../../assets/Line.png";
import vector from "../../assets/UrgentTasksIcon.svg";
import "./styles/urgent-tasks.css";

export const UrgentTasks = () => {
  return (
    <div className="urgent-tasks">
      <h1 className="text-wrapper urgentHeader">Urgent Tasks</h1>

      <div className="warning-message">
        <img className="vector" alt="Vector" src={vector} />

        <img className="line" alt="Line" src={line} />

        <p className="this-is-a-warning-as">
          <span className="span">This is a warning as</span>

          <span className="text-wrapper-2"> task 255</span>

          <span className="span">
            {" "}
            is behind on schedule. Please assign more resources to prevent it
            from falling behind. <br />
          </span>

          <a className="warningLink" href="#">View Warning</a>
        </p>
      </div>

      <div className="warning-message">
        <img className="vector" alt="Vector" src={vector} />

        <img className="line" alt="Line" src={line} />

        <p className="this-is-a-warning-as">
          <span className="span">This is a warning as</span>

          <span className="text-wrapper-2"> task 255</span>

          <span className="span">
            {" "}
            is behind on schedule. Please assign more resources to prevent it
            from falling behind. <br />
          </span>

          <a className="warningLink" href="#">View Warning</a>
        </p>
      </div>

      <div className="warning-message">
        <img className="vector" alt="Vector" src={vector} />

        <img className="line" alt="Line" src={line} />

        <p className="this-is-a-warning-as">
          <span className="span">This is a warning as</span>

          <span className="text-wrapper-2"> task 255</span>

          <span className="span">
            {" "}
            is behind on schedule. Please assign more resources to prevent it
            from falling behind. <br />
          </span>

          <a className="warningLink" href="#">View Warning</a>
        </p>
      </div>
    </div>
  );
};

export default UrgentTasks;
