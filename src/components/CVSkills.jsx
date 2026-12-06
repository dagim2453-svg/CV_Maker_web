export default function CVSkills({ skills = [] }) {
  const filledEntries = skills.filter((item) => item !== "");

  if (filledEntries.length === 0) {
    return null;
  }
  return (
    <>
      <div className="cv-skills-section">
        {skills !== "" && <h3>Skills</h3>}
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
