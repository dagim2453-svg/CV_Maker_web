import { ExperienceEntry } from "./ExperienceEntry";
export function WorkExperienceForm({
  experience = [],
  onChange,
  onAdd,
  onRemove,
}) {
  return (
    <fieldset className="experience-fieldset">
      <legend>Education</legend>
      {experience.map((entry, index) => (
        <ExperienceEntry
          key={entry.id}
          entry={entry}
          index={index}
          onChange={onChange}
          onRemove={onRemove}
        />
      ))}
      <button type="button" className="add-education-btn" onClick={onAdd}>
        + Add Experience
      </button>
    </fieldset>
  );
}
