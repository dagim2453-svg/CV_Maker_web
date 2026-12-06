import { ExperienceEntry } from "./ExperienceEntry";
export function ExperienceForm({ experience = [], onChange, onAdd, onRemove }) {
  return (
    <fieldset className="experience-fieldset">
      <legend>Experience</legend>
      {experience.map((entry, index) => (
        <ExperienceEntry
          key={entry.id}
          entry={entry}
          index={index}
          onChange={onChange}
          onRemove={onRemove}
        />
      ))}
      <button type="button" className="add-experience-btn" onClick={onAdd}>
        + Add Experience
      </button>
    </fieldset>
  );
}
