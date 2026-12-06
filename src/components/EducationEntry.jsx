export function EducationEntry({ entry, index, onChange, onRemove }) {
  return (
    <>
      <form action="" className="education-form">
        <div className="education-entry-header">
          <h4>Education {index + 1}</h4>
          <button
            type="button"
            className="remove-btn"
            onClick={() => onRemove(entry.id)}
          >
            Remove
          </button>
        </div>
        <div className="education-input-field">
          <input
            type="text"
            name="school"
            value={entry.school}
            onChange={(e) => onChange(entry.id, e)}
            id=""
            placeholder="university/college"
          />
          <input
            type="text"
            name="degree"
            value={entry.degree}
            onChange={(e) => onChange(entry.id, e)}
            id=""
            placeholder="degree"
          />
          <input
            type="text"
            name="field"
            value={entry.field}
            onChange={(e) => onChange(entry.id, e)}
            id=""
            placeholder="field"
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
        </div>
      </form>
    </>
  );
}
