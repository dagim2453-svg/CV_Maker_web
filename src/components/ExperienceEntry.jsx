export function ExperienceEntry({ entry, index, onChange, onRemove }) {
  return (
    <>
      <form action="" className="experience-form">
        <div className="entry-header">
          <h4>Experience #{index + 1}</h4>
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
          value={entry.field}
          onChange={(e) => onChange(entry.id, e)}
          id=""
          placeholder="description"
        />
      </form>
    </>
  );
}

// return <>
//   <fieldset className="work-experience-fieldset">
//       <legend>Work Experience</legend>
//       <form action="" className="work-experience-form">
//         <input type="text" name="" id="" placeholder="company" />
//         <input type="text" name="" id="" placeholder="role" />
//         <input type="text" name="" id="" placeholder="start date" />
//         <input type="text" name="" id="" placeholder="end date" />
//         <textarea name="" id="" placeholder="Description"></textarea>
//       </form>
//     </fieldset>
//   </>
