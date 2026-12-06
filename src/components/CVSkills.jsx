export default function CVSkills({ skills = [] }) {
  const filledEntries = skills.filter((item) => item !== "");

  if (filledEntries.length === 0) {
    return null;
  }
  return (
    <>
      {skills !== "" && <h3>Skills</h3>}
      <div className="cv-skills-section">
        <div className="cv-skills-list">
          {skills.map((skill, index) => (
            <span key={`${skill}-${index}`} className="skill">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
