export default function CVHeader({ personal }) {
  return (
    <>
      <section className="cv-header">
        {personal.name.trim() !== "" && <h2>{personal.name}</h2>}

        <div className="additional-info">
          {personal.email.trim() !== "" && (
            <span>
              {personal.email} <strong> | </strong>
            </span>
          )}

          {personal.phone.trim() !== "" && <span>{personal.phone}</span>}

          {personal.location.trim() !== "" && (
            <span>
              <strong>| </strong>
              {personal.location}
            </span>
          )}

          <div>
            {personal.linkedIn.trim() !== "" && (
              <span>LinkedIn : {personal.linkedIn}</span>
            )}
            {personal.github.trim() !== "" && (
              <span>
                <strong> | </strong>
                Github: {personal.github}
              </span>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
