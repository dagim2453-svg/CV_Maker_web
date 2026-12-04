import CVHeader from "./CVHeader";
import { CVEducation } from "./CVEducation";
export function CVpreview({ cvData }) {
  return (
    <>
      <section className="cv-section">
        <CVHeader personal={cvData.personal} />
        <CVEducation educational={cvData.educational} />
      </section>
    </>
  );
}
