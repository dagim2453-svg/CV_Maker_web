import { initialCvData } from "./data";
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
    console.log("add clicked");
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

  return (
    <>
      <CVpreview cvData={cvData} />
      <FormPanel
        cvData={cvData}
        onPersonalChange={handlePersonalChange}
        onEducationalChange={handleEducationalChange}
        onAddEducation={handleAddEducation}
        onRemoveEducation={handleRemoveEducation}
      />
    </>
  );
}

export default App;
