import React from "react";
import { CheckCircle } from "lucide-react";

export default function SummaryScreen({ formData, onBack, onSubmitToServer }) {
  // onSubmitToServer optional: send final payload to backend

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex items-center gap-4 mb-6">
        <CheckCircle size={48} className="text-green-500" />
        <div>
          <h2 className="text-2xl font-bold">Completed</h2>
          <p className="text-gray-600">Review summary below — submit to server when ready.</p>
        </div>
      </div>

      {/* ... render same summary blocks as your original; minimal due to length */}
      <div className="space-y-6">
        <div>
          <h3 className="font-semibold">Personal</h3>
          <p><strong>Name:</strong> {formData.screen1.name}</p>
          <p><strong>Email:</strong> {formData.screen1.email}</p>
          <p><strong>Phone:</strong> {formData.screen1.phone}</p>
        </div>

        <div>
          <h3 className="font-semibold">Professional</h3>
          <p><strong>Birth:</strong> {formData.screen2.birthDate}</p>
          <p><strong>Department:</strong> {formData.screen2.department}</p>
        </div>

        <div>
          <h3 className="font-semibold">Projects ({formData.screen3.projects.length})</h3>
          {formData.screen3.projects.map((p, i) => (
            <div key={i} className="p-3 border rounded mb-2">
              <div className="flex justify-between"><strong>{p.projectName}</strong><span>${p.budget}</span></div>
              <div className="text-sm text-gray-600">{p.description}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button onClick={onBack} className="px-6 py-3 rounded bg-gray-100">Back</button>
        <button onClick={() => onSubmitToServer && onSubmitToServer()} className="ml-auto px-6 py-3 bg-green-600 text-white rounded">Submit to Server</button>
      </div>
    </div>
  );
}