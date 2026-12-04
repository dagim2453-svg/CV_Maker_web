import { EducationEntry } from "./EducationEntry";
export function EducationForm({ educational = [], onChange, onAdd, onRemove }) {
  return (
    <fieldset className="education-fieldset">
      <legend>Education</legend>
      {educational.map((entry, index) => (
        <EducationEntry
          key={entry.id}
          entry={entry}
          index={index}
          onChange={onChange}
          onRemove={onRemove}
        />
      ))}
      <button type="button" className="add-education-btn" onClick={onAdd}>
        + Add Education
      </button>
    </fieldset>
  );
}
