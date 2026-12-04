function hasAnyValue(entry) {
  return (
    entry.school.trim() !== "" ||
    entry.degree.trim() !== "" ||
    entry.field.trim() !== "" ||
    entry.from.trim() !== "" ||
    entry.to.trim() !== ""
  );
}

export function CVEducation({ educational = [] }) {
  const filledEntries = educational.filter(hasAnyValue);

  if (filledEntries.length === 0) {
    return null;
  }

  return (
    <>
      {filledEntries.map((entry) => (
        <section key={entry.id} className="education-section">
          <h3>Education</h3>

          <div id={entry.id} className="education-content">
            <div className="left-div">
              {entry.from !== "" && <p className="start-date">{entry.from}</p>}
              {entry.to !== "" && <p className="end-date">-{entry.to}</p>}
            </div>

            <div className="right-div">
              <div className="school-name">
                {entry.school.trim() !== "" && <strong>{entry.school} </strong>}
              </div>
              {entry.field.trim() !== "" && (
                <div className="field-degree">
                  {entry.degree} in {entry.field}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
