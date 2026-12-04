import { PersonalForm } from "./PersonalForm";
import { EducationForm } from "./EducationForm";
import { Skills } from "./skills";
import { WorkExperience } from "./WorkExperience";
export default function FormPanel({
  cvData,
  onPersonalChange,
  onEducationalChange,
}) {
  return (
    <>
      <PersonalForm personal={cvData.personal} onChange={onPersonalChange} />
      <EducationForm
        educational={cvData.educational}
        onChange={onEducationalChange}
      />
      <Skills />
      <WorkExperience />
    </>
  );
}
