import { useState } from "react";

export function Skills({ skills = [], onAdd, onRemove }) {
  const [skillInput, setSkillInput] = useState("");
  function handleAddClick() {
    const trimmed = skillInput.trim();
    if (!trimmed) {
      return;
    }
    onAdd(trimmed);
    setSkillInput("");
  }
  return (
    <>
      <fieldset>
        <legend>Skills</legend>
        <div className="skills-input-container">
          <input
            className="skills-input"
            type="text"
            name=""
            id=""
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            placeholder="Enter your skill"
          />
          <button
            type="button"
            className="add-skill-btn"
            onClick={handleAddClick}
          >
            Add
          </button>
        </div>
        <div className="skills-form-list">
          {skills.map((skill, index) => (
            <span key={`${skill}-${index}`} className="skill">
              {skill}
              <button type="button" onClick={() => onRemove(index)}>
                X
              </button>
            </span>
          ))}
        </div>
      </fieldset>
    </>
  );
}
