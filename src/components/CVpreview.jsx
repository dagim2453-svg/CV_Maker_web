import CVHeader from "./CVHeader";
export function CVpreview({ cvData }) {
  return (
    <>
      <section className="cv-section">
        <CVHeader personal={cvData.personal} />
      </section>
    </>
  );
}
