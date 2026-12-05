import CVHeader from "./CVHeader";
import { CVEducation } from "./CVEducation";
import CVSkills from "./CVSkills";
import { CVExperience } from "./CVExperience";
export function CVpreview({ cvData }) {
  return (
    <>
      <section className="cv-section">
        <CVHeader personal={cvData.personal} />
        <CVEducation educational={cvData.educational} />
        <CVExperience experience={cvData.experience} />
        <CVSkills skills={cvData.skills} />
      </section>
    </>
  );
}
