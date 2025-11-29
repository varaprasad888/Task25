import React, { useState } from "react";
// import ProjectsTable from "../Components/ProjectsTable";
import ProjectsTable from "../Components/ProjectTable";


/**
 * Projects handled locally until user completes; uses ProjectsTable.
 * Modal remains for adding/editing projects (keeps UX from original).
 * Table has Add button inside header (per request).
 */
export default function Screen3({ onSave }) {
  const [projects, setProjects] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [current, setCurrent] = useState({ projectName:"", description:"", budget:"", status:"" });
  const [errors, setErrors] = useState({});

  const validateProject = () => {
    const e = {};
    if (!/^[A-Za-z0-9\s]{3,50}$/.test(current.projectName)) e.projectName = "3-50 alphanumeric";
    if (!current.description || current.description.length < 10) e.description = "Min 10 chars";
    if (!/^[0-9]+(\.[0-9]{1,2})?$/.test(current.budget)) e.budget = "Invalid number";
    if (!current.status) e.status = "Select status";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const addOrUpdate = () => {
    if (!validateProject()) return;
    if (editIndex !== null) {
      const next = [...projects]; next[editIndex] = current; setProjects(next);
    } else {
      setProjects(prev => [...prev, current]);
    }
    setOpenModal(false); setEditIndex(null);
    setCurrent({ projectName:"", description:"", budget:"", status:"" }); setErrors({});
  };

  const handleEdit = (i) => { setCurrent(projects[i]); setEditIndex(i); setOpenModal(true); setErrors({}); };
  const handleDelete = (i) => setProjects(prev => prev.filter((_, idx) => idx !== i));

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-4">Projects</h2>

      <ProjectsTable projects={projects} onAdd={() => { setOpenModal(true); setCurrent({ projectName:"", description:"", budget:"", status:"" }); setEditIndex(null); }} onEdit={handleEdit} onDelete={handleDelete} />

      <div className="mt-6">
        <button onClick={() => { if (projects.length === 0) { alert("Add at least one project"); return; } onSave({ projects }); }} className={`w-full text-lg py-3 rounded ${projects.length===0 ? "bg-gray-300 text-gray-600" : "bg-green-600 hover:bg-green-700 text-white"}`}>
          Complete & View Summary
        </button>
      </div>

      {openModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-40 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg shadow-xl overflow-auto">
            <div className="px-6 py-4 border-b flex justify-between items-center">
              <h3 className="font-bold">{editIndex!==null ? "Edit Project" : "Add Project"}</h3>
              <button onClick={() => setOpenModal(false)} className="text-gray-600">Close</button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block mb-1">Project Name *</label>
                <input value={current.projectName} onChange={e=>setCurrent({...current, projectName:e.target.value})} className={`w-full p-3 border rounded ${errors.projectName ? "border-red-500" : ""}`} />
                {errors.projectName && <p className="text-red-600 text-sm mt-1">{errors.projectName}</p>}
              </div>

              <div>
                <label className="block mb-1">Description *</label>
                <textarea value={current.description} onChange={e=>setCurrent({...current, description:e.target.value})} rows={3} className={`w-full p-3 border rounded ${errors.description ? "border-red-500" : ""}`}></textarea>
                {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1">Budget *</label>
                  <input value={current.budget} onChange={e=>setCurrent({...current, budget:e.target.value})} className={`w-full p-3 border rounded ${errors.budget ? "border-red-500" : ""}`} />
                  {errors.budget && <p className="text-red-600 text-sm mt-1">{errors.budget}</p>}
                </div>
                <div>
                  <label className="block mb-1">Status *</label>
                  <select value={current.status} onChange={e=>setCurrent({...current, status:e.target.value})} className={`w-full p-3 border rounded ${errors.status ? "border-red-500" : ""}`}>
                    <option value="">Select</option>
                    <option value="planning">Planning</option>
                    <option value="in-progress">in-progress</option>
                    <option value="completed">completed</option>
                  </select>
                  {errors.status && <p className="text-red-600 text-sm mt-1">{errors.status}</p>}
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setOpenModal(false)} className="px-4 py-3 bg-gray-100 rounded">Cancel</button>
                <button onClick={addOrUpdate} className="px-6 py-3 bg-blue-600 text-white rounded ml-auto">{editIndex!==null ? "Update" : "Add"}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}