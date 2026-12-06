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
  onRemoveSkill,
  onLoadSample,
  onhandleClearCv,
}) {
  return (
    <>
      <form className="form-panel"></form>
      <div className="panel-actions">
        <button
          type="button"
          className="load-sample-btn"
          onClick={onLoadSample}
        >
          Load preview
        </button>
        <button
          type="button"
          className="clear-cv-btn"
          onClick={onhandleClearCv}
        >
          Clear All
        </button>
      </div>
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
      <Skills
        skills={cvData.skills}
        onAdd={onAddSkill}
        onRemove={onRemoveSkill}
      />
    </>
  );
}
