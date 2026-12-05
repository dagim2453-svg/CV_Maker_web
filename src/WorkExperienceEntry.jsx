export function WorkExperienceEntry({ entry, index, onChange, onRemove }) {
  return (
    <>
      <form action="" className="work-experience-form">
        <div className="experience-entry-header">
          <h4>Work Experience #{index + 1}</h4>
          <button
            type="button"
            className="remove-btn"
            onClick={() => onRemove(entry.id)}
          >
            Remove
          </button>
        </div>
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
          value={entry.degree}
          onChange={(e) => onChange(entry.id, e)}
          id=""
          placeholder="role"
        />
        <input
          type="text"
          name="from"
          value={entry.field}
          onChange={(e) => onChange(entry.id, e)}
          id=""
          placeholder="from"
        />
        <input
          type="text"
          name="to"
          value={entry.to}
          onChange={(e) => onChange(entry.id, e)}
          id=""
          placeholder="start date"
        />
        <input
          type="text"
          name="description"
          value={entry.to}
          onChange={(e) => onChange(entry.id, e)}
          id=""
          placeholder="description"
        />
      </form>
    </>
  );
}
