import { useState } from "react";

export function Skills({ onAdd }) {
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
        <input
          type="text"
          name=""
          id=""
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          placeholder="Enter your skill"
        />
        <button type="button" onClick={handleAddClick}>
          Add
        </button>
      </fieldset>
    </>
  );
}
