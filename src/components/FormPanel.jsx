import { Skills } from "./skills";
import { PersonalForm } from "./PersonalForm";
import { EducationForm } from "./EducationForm";
export default function FormPanel() {
  return (
    <>
      <PersonalForm />
      <EducationForm />
      <Skills />
    </>
  );
}
