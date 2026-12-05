import { PersonalForm } from "./PersonalForm";
import { EducationForm } from "./EducationForm";
import { Skills } from "./skills";
import { WorkExperienceForm } from "./WorkExperienceForm";
export default function FormPanel({
  cvData,
  onPersonalChange,
  onEducationalChange,
  onAddEducation,
  onRemoveEducation,
  onExperienceChange,
  onAddExperience,
  onRemoveExperience,
  onAddSkill,
}) {
  return (
    <>
      <PersonalForm personal={cvData.personal} onChange={onPersonalChange} />
      <EducationForm
        educational={cvData.educational}
        onChange={onEducationalChange}
        onAdd={onAddEducation}
        onRemove={onRemoveEducation}
      />

      <WorkExperienceForm
        experience={cvData.experience}
        onChange={onExperienceChange}
        onAdd={onAddExperience}
        onRemove={onRemoveExperience}
      />
      <Skills skills={cvData.skills} onAdd={onAddSkill} />
    </>
  );
}
