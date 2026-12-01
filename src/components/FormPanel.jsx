import { PersonalForm } from "./PersonalForm";
import { EducationForm } from "./EducationForm";
import { Skills } from "./skills";
import { WorkExperience } from "./WorkExperience";
export default function FormPanel({ cvData, onPersonalChange }) {
  return (
    <>
      <PersonalForm personal={cvData.personal} onchange={onPersonalChange} />
      <EducationForm />
      <Skills />
      <WorkExperience />
    </>
  );
}
