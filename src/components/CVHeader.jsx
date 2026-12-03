export default function CVHeader({ personal }) {
  if (!personal) {
    return null;
  }
  return (
    <>
      <section className="cv-header">
        <h2>{personal.name}</h2>

        <div className="additional-info">
          <span>
            {personal.email} <strong>| </strong>
          </span>
          <span>
            {personal.phone} <strong>| </strong>
          </span>
          <span>{personal.location}</span>
          <div>
            <span>LinkedIn : {personal.linkedIn}</span>
            <span> Github: {personal.github}</span>
          </div>
        </div>
      </section>
    </>
  );
}
