import React, { useState } from "react";
import Screen1 from "./Screens/Screen1";
import Screen2 from "./Screens/Screen2";
import Screen3 from "./Screens/Screen3";
import SummaryScreen from "./Screens/SummaryScreen";
import ThemeToggle from "./Components/ThemeToggle";
import { useTheme } from "./Context/ThemeContext";

export default function MultiStepForm(){
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ screen1:{}, screen2:{}, screen3:{ projects: [] } });
  const [finished, setFinished] = useState(false);
  const { theme } = useTheme();

  const handleSave = (s, data) => {
    setFormData(prev => ({ ...prev, [`screen${s}`]: data }));
    setStep(s+1);
    if (s === 3) setFinished(true);
  };

  const submitToServer = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error("Failed");
      alert("Saved to server");
    } catch (err) {
      alert("Server error: " + err.message);
    }
  };

  if (finished) {
    return <div className="min-h-screen p-8 bg-gray-100"><div className="max-w-6xl mx-auto"><SummaryScreen formData={formData} onBack={() => setFinished(false)} onSubmitToServer={submitToServer} /></div></div>;
  }

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Multi-Step Form</h1>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3">
          {[1,2,3].map(n => (
            <div key={n} className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold ${step===n ? 'bg-blue-600 text-white scale-105' : 'bg-gray-300 text-gray-700'}`}>{n}</div>
          ))}
        </div>

        {step === 1 && <Screen1 onSave={(data)=>handleSave(1, data)} />}
        {step === 2 && <Screen2 onSave={(data)=>handleSave(2, data)} />}
        {step === 3 && <Screen3 onSave={(data)=>handleSave(3, data)} />}
      </div>
    </div>
  );
}