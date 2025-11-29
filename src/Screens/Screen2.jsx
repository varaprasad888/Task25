import React, { useState } from "react";

const DEPARTMENTS = ['Engineering','Marketing','Sales','HR','Finance'];
const SKILLS = ['JavaScript','Python','Java','React','Node.js','SQL','AWS','Docker'];

export default function Screen2({ onSave }) {
  const [vals, setVals] = useState({ birthDate:"", joinDate:"", department:"", skills:[], experience:"" });
  const [errors, setErrors] = useState({});
  const [showSkills, setShowSkills] = useState(false);

  const toggleSkill = (s) => setVals(prev => ({ ...prev, skills: prev.skills.includes(s) ? prev.skills.filter(x=>x!==s) : [...prev.skills, s] }));

  const validate = () => {
    const e = {};
    if (!vals.birthDate) e.birthDate = "Birth date required";
    if (!vals.joinDate) e.joinDate = "Join date required";
    if (!vals.department) e.department = "Department required";
    if (vals.skills.length === 0) e.skills = "Select at least one skill";
    if (!vals.experience) e.experience = "Experience required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-6">Professional Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1">Birth Date *</label>
          <input type="date" value={vals.birthDate} onChange={e=>setVals({...vals, birthDate:e.target.value})} className={`w-full p-3 border rounded ${errors.birthDate ? "border-red-500" : ""}`} />
          {errors.birthDate && <p className="text-red-600 text-sm mt-1">{errors.birthDate}</p>}
        </div>

        <div>
          <label className="block mb-1">Join Date *</label>
          <input type="date" value={vals.joinDate} onChange={e=>setVals({...vals, joinDate:e.target.value})} className={`w-full p-3 border rounded ${errors.joinDate ? "border-red-500" : ""}`} />
          {errors.joinDate && <p className="text-red-600 text-sm mt-1">{errors.joinDate}</p>}
        </div>

        <div>
          <label className="block mb-1">Department *</label>
          <select value={vals.department} onChange={e=>setVals({...vals, department:e.target.value})} className={`w-full p-3 border rounded ${errors.department ? "border-red-500" : ""}`}>
            <option value="">Select</option>
            {DEPARTMENTS.map(d=> <option key={d} value={d}>{d}</option>)}
          </select>
          {errors.department && <p className="text-red-600 text-sm mt-1">{errors.department}</p>}
        </div>

        <div>
          <label className="block mb-1">Experience *</label>
          <div className="flex gap-3">
            {['0-2','3-5','6-10','10+'].map(opt=>(
              <label key={opt} className="flex items-center gap-2">
                <input type="radio" checked={vals.experience===opt} onChange={()=>setVals({...vals, experience:opt})} />
                <span>{opt}</span>
              </label>
            ))}
          </div>
          {errors.experience && <p className="text-red-600 text-sm mt-1">{errors.experience}</p>}
        </div>

        <div className="md:col-span-2 relative">
          <label className="block mb-1">Skills *</label>
          <div onClick={()=>setShowSkills(s=>!s)} className={`w-full p-3 border rounded ${errors.skills ? "border-red-500" : ""} cursor-pointer`}>
            {vals.skills.length ? vals.skills.map(s=> <span key={s} className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded mr-1">{s}</span>) : <span className="text-gray-400">Select skills</span>}
          </div>

          {showSkills && (
            <div className="absolute z-30 bg-white border shadow p-3 mt-2 w-full max-h-44 overflow-auto">
              {SKILLS.map(skill => (
                <label key={skill} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <input type="checkbox" checked={vals.skills.includes(skill)} onChange={()=>toggleSkill(skill)} />
                  <span>{skill}</span>
                </label>
              ))}
            </div>
          )}
          {errors.skills && <p className="text-red-600 text-sm mt-1">{errors.skills}</p>}
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button onClick={() => { if (validate()) onSave(vals); }} className="ml-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-lg shadow">
          Save & Continue
        </button>
      </div>
    </div>
  );
}
