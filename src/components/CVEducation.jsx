export function CVEducation({ educational }) {
  const hasEducationalInput =
    educational[0].from.trim() !== "" ||
    educational[0].to.trim() !== "" ||
    educational[0].school.trim() !== "" ||
    educational[0].degree.trim() !== "" ||
    educational[0].field.trim() !== "";

  return (
    <>
      <section className="education-section">
        {hasEducationalInput && <h3>Education</h3>}

        <div className="education-content">
          <div className="left-div">
            {educational[0].from !== "" && (
              <p className="start-date">{educational[0].from}</p>
            )}
            {educational[0].to !== "" && (
              <p className="end-date">-{educational[0].to}</p>
            )}
          </div>

          <div className="right-div">
            <div className="school-name">
              {educational[0].school.trim() !== "" && (
                <strong>{educational[0].school} </strong>
              )}
            </div>
            {educational[0].field.trim() !== "" && (
              <div className="field-degree">
                {educational[0].degree} in {educational[0].field}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
