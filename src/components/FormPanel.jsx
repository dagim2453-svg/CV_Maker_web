import { PersonalForm } from "./PersonalForm";
import { EducationForm } from "./EducationForm";
import { Skills } from "./skills";
import { ExperienceForm } from "./ExperienceForm";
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
      <div className="form-panel">
        <div className="panel-btns">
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
          <button
            type="button"
            className="print-btn"
            onClick={() => window.print()}
          >
            Download/Print CV
          </button>
        </div>
        <PersonalForm personal={cvData.personal} onChange={onPersonalChange} />
        <EducationForm
          educational={cvData.educational}
          onChange={onEducationalChange}
          onAdd={onAddEducation}
          onRemove={onRemoveEducation}
        />

        <ExperienceForm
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
      </div>
    </>
  );
}
