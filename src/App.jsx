import { initialCvData, sampleCvData } from "./data";
import { useState } from "react";
import FormPanel from "./components/FormPanel";
import { CVpreview } from "./components/CVpreview";
import "./App.css";

function App() {
  const [cvData, setCvData] = useState(initialCvData);

  function handlePersonalChange(e) {
    const { name, value } = e.target;
    setCvData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [name]: value,
      },
    }));
  }
  function handleEducationalChange(id, e) {
    const { name, value } = e.target;
    setCvData((prev) => ({
      ...prev,
      educational: prev.educational.map((item) =>
        item.id === id ? { ...item, [name]: value } : item,
      ),
    }));
  }

  function handleAddEducation() {
    setCvData((prev) => ({
      ...prev,
      educational: [
        ...prev.educational,
        {
          id: Date.now(),
          school: "",
          degree: "",
          field: "",
          from: "",
          to: "",
        },
      ],
    }));
  }
  function handleRemoveEducation(id) {
    setCvData((prev) => ({
      ...prev,
      educational: prev.educational.filter((entry) => entry.id !== id),
    }));
  }

  function handleExperienceChange(id, e) {
    const { name, value } = e.target;
    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.map((item) =>
        item.id === id ? { ...item, [name]: value } : item,
      ),
    }));
  }
  function handleAddExperience() {
    console.log("add clicked");
    setCvData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: Date.now(),
          company: "",
          role: "",
          from: "",
          to: "",
          description: "",
        },
      ],
    }));
  }

  function handleRemoveExperience(id) {
    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.filter((entry) => entry.id !== id),
    }));
  }
  function handleAddSkill(newSkill) {
    if (typeof newSkill !== "string") return;
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    setCvData((prev) => ({
      ...prev,
      skills: [...prev.skills, trimmed],
    }));
  }
  function handleRemoveSkill(indexToRemove) {
    setCvData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, idx) => idx !== indexToRemove),
    }));
  }
  function handleLoadSample() {
    setCvData(sampleCvData);
  }
  function handleClearCV() {
    setCvData(initialCvData);
  }
  return (
    <>
      <div className="main-container">
        <FormPanel
          cvData={cvData}
          onPersonalChange={handlePersonalChange}
          onEducationalChange={handleEducationalChange}
          onAddEducation={handleAddEducation}
          onRemoveEducation={handleRemoveEducation}
          onExperienceChange={handleExperienceChange}
          onAddExperience={handleAddExperience}
          onRemoveExperience={handleRemoveExperience}
          onAddSkill={handleAddSkill}
          onRemoveSkill={handleRemoveSkill}
          onLoadSample={handleLoadSample}
          onhandleClearCv={handleClearCV}
        />
        <CVpreview cvData={cvData} />
      </div>
    </>
  );
}

export default App;
