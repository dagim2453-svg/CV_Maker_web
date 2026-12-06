export default function CVSkills({ skills = [] }) {
  return (
    <>
      <div className="skills-section">
        {skills.map((skill, index) => (
          <span key={`${skill}-${index}`} className="skill">
            {skill}
          </span>
        ))}
      </div>
    </>
  );
}
