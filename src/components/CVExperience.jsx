function hasAnyValue(entry) {
  return (
    entry.company.trim() !== "" ||
    entry.role.trim() !== "" ||
    entry.description.trim() !== "" ||
    entry.from.trim() !== "" ||
    entry.to.trim() !== ""
  );
}

export default function CVExperience({ experience = [] }) {
  const filledEntries = experience.filter(hasAnyValue);

  if (filledEntries.length === 0) {
    return null;
  }

  return (
    <>
      <h3>Work Experience</h3>
      {filledEntries.map((entry) => (
        <section key={entry.id} className="experience-section">
          <div id={entry.id} className="experience-content">
            <div className="left-div">
              {entry.from !== "" && <p className="start-date">{entry.from}</p>}
              {entry.to !== "" && <p className="end-date">-{entry.to}</p>}
            </div>

            <div className="right-div">
              <div className="company-name">
                {entry.company.trim() !== "" && (
                  <strong>{entry.company} </strong>
                )}
              </div>
              {entry.role.trim() !== "" && (
                <div className="role">{entry.role}</div>
              )}
              {entry.description.trim() !== "" && (
                <div className="experience-description">
                  {entry.description}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
