export function ExperienceEntry({ entry, index, onChange, onRemove }) {
  return (
    <>
      <div className="experience-form">
        <div className="experience-entry-header">
          <h4>Experience {index + 1}</h4>
          <button
            type="button"
            className="experience-remove-btn"
            onClick={() => onRemove(entry.id)}
          >
            Remove
          </button>
        </div>
        <div className="experience-input-field">
          <input
            type="text"
            name="company"
            value={entry.company}
            onChange={(e) => onChange(entry.id, e)}
            id=""
            placeholder="company"
          />
          <input
            type="text"
            name="role"
            value={entry.role}
            onChange={(e) => onChange(entry.id, e)}
            id=""
            placeholder="role"
          />

          <input
            type="text"
            name="from"
            value={entry.from}
            onChange={(e) => onChange(entry.id, e)}
            id=""
            placeholder="start date"
          />
          <input
            type="text"
            name="to"
            value={entry.to}
            onChange={(e) => onChange(entry.id, e)}
            id=""
            placeholder="end date"
          />
          <input
            type="text"
            name="description"
            value={entry.description}
            onChange={(e) => onChange(entry.id, e)}
            id=""
            placeholder="description"
          />
        </div>
      </div>
    </>
  );
}
