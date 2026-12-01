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
      prev,
      personal: {
        ...prev.personal,
        [name]: value,
      },
    }));
  }

  return (
    <>
      <CVpreview cvData={cvData} />
      <FormPanel cvData={cvData} onPersonalChange={handlePersonalChange} />
    </>
  );
}

export default App;
