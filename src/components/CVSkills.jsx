export default function CVSkills({ skills = [] }) {
  return (
    <>
      <div className="skills-section">
        {skills.map((skill, index) => (
          <div key={`${skill}- ${index}`} className="skill">
            {skill}
          </div>
        ))}
      </div>
    </>
  );
}
