import React from "react";
import "../styles/accordian.css";
import "./styles/forum-post.css";

const ForumPost = ({id, title, technical, topic, description, role}) => {
  const headingId = `heading${id}`;
  const collapseId = `collapse${id}`;

  return (
    <div className="accordion-item">
      
      <h2 className="accordion-header" id={headingId}>
        <div></div> {/* This empty div is here to compensate for the small grid collumn that usually houses the 
        custom checkbox in other accordions on the site  */}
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
              <span >
                <small className="text-muted">
                  <div className={"identifier " + (technical ? "technical" : "non-technical")}>{technical ? "Technical" : "Non-Technical"}</div>
                  <div className={"identifier topic" }>{topic}</div>
                </small>
              </span>           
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
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default ForumPost;
