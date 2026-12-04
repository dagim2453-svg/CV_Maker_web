export function EducationForm({ educational = [], onChange }) {
  const firstEntry = educational[0] || {
    school: "",
    degree: "Software",
    field: "",
    from: "",
    to: "",
  };
  return (
    <>
      <fieldset className="education-fieldset">
        <legend>Education</legend>
        <form action="" className="education-form">
          <input
            type="text"
            name="school"
            value={firstEntry.school}
            onChange={onChange}
            id=""
            placeholder="university/college"
          />
          <input
            type="text"
            name="degree"
            value={firstEntry.degree}
            onChange={onChange}
            id=""
            placeholder="degree"
          />
          <input
            type="text"
            name="field"
            value={firstEntry.field}
            onChange={onChange}
            id=""
            placeholder="field"
          />
          <input
            type="text"
            name="from"
            value={firstEntry.from}
            onChange={onChange}
            id=""
            placeholder="start date"
          />
          <input
            type="text"
            name="to"
            value={firstEntry.to}
            onChange={onChange}
            id=""
            placeholder="end date"
          />
        </form>
      </fieldset>
    </>
  );
}
