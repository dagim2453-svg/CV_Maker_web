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
  function handleEducationalChange(e) {
    const { name, value } = e.target;
    setCvData((prev) => ({
      ...prev,
      educational: prev.educational.map((item) =>
        item.id === 1 ? { ...item, [name]: value } : item,
      ),
    }));
  }

  return (
    <>
      <CVpreview cvData={cvData} />
      <FormPanel
        cvData={cvData}
        onPersonalChange={handlePersonalChange}
        onEducationalChange={handleEducationalChange}
      />
    </>
  );
}

export default App;
