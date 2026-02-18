import { ChevronRight } from "lucide-react";
import { useState } from "react";

export default function RightPanel() {
  const [sections, setSections] = useState({
    tasks: false,
    fields: false,
    linked: false,
    history: false,
  });
  const [status, setStatus] = useState("To Do");
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);

  const toggleSection = (key) => {
    setSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const statuses = [
    { label: "To Do", description: null },
    { label: "Work in Progress", description: "In Progress" },
    { label: "Needs Review", description: "In Progress" },
    { label: "Completed", description: "Done" },
  ];

  return (
    <aside className="w-[360px] bg-white border-l p-6 overflow-y-auto">
      {/* Status */}
      <div className="mb-6 relative">
        <button
          onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
          className="w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-lg flex items-center justify-between hover:bg-blue-700 transition-colors"
        >
          <span>{status}</span>
          <span className="text-lg">▼</span>
        </button>
        
        {statusDropdownOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
            {statuses.map((s, i) => (
              <button
                key={i}
                onClick={() => {
                  setStatus(s.label);
                  setStatusDropdownOpen(false);
                }}
                className="w-full px-4 py-3 text-left bg-white hover:bg-gray-100 border-b last:border-b-0 flex items-start gap-3 transition-colors"
              >
                <span className="text-blue-600 text-lg mt-0.5">→</span>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{s.label}</div>
                  {s.description && (
                    <div className="text-xs text-gray-600">{s.description}</div>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Priority */}
      <div className="mb-6">
        <label className="text-xs text-gray-500 block mb-2 font-semibold uppercase tracking-wide">
          Priority
        </label>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
          <select className="flex-1 border rounded-lg p-2 text-sm bg-white">
            <option>Medium</option>
            <option>High</option>
            <option>Low</option>
          </select>
        </div>
      </div>

      {/* Assigned To */}
      <div className="mb-6">
        <label className="text-xs text-gray-500 block mb-2 font-semibold uppercase tracking-wide">
          Assigned To
        </label>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-600 hover:underline cursor-pointer text-sm">Assign to me</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-red-300 to-pink-300"></div>
          <select className="flex-1 border rounded-lg p-2 text-sm bg-white">
            <option>Allie Harmon</option>
          </select>
        </div>
      </div>

      {/* Project */}
      <div className="mb-6">
        <label className="text-xs text-gray-500 block mb-2 font-semibold uppercase tracking-wide">
          Project
        </label>
        <select className="w-full border rounded-lg p-2 text-sm bg-white">
          <option>Administrative</option>
        </select>
      </div>

      {/* Ticket Type */}
      <div className="mb-6">
        <label className="text-xs text-gray-500 block mb-2 font-semibold uppercase tracking-wide">
          Ticket Type
        </label>
        <div className="flex items-center gap-2">
          <select className="flex-1 border rounded-lg p-2 text-sm bg-white">
            <option>Task</option>
            <option>Bug</option>
            <option>Feature</option>
          </select>
        </div>
      </div>

      {/* Due Date */}
      <div className="mb-6">
        <label className="text-xs text-gray-500 block mb-2 font-semibold uppercase tracking-wide">
          Due Date
        </label>
        <input
          type="text"
          placeholder="mm/dd/yyyy"
          className="w-full border rounded-lg p-2 text-sm bg-white"
        />
      </div>

      {/* Reporter */}
      <div className="mb-6">
        <label className="text-xs text-gray-500 block mb-2 font-semibold uppercase tracking-wide">
          Reporter
        </label>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-red-300 to-pink-300"></div>
          <select className="flex-1 border rounded-lg p-2 text-sm bg-white">
            <option>Allie Harmon</option>
          </select>
        </div>
      </div>

      {/* Tags */}
      <div className="mb-6">
        <label className="text-xs text-gray-500 block mb-2 font-semibold uppercase tracking-wide">
          Tags
        </label>
        <button className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">Add Tag +</button>
      </div>

      {/* Divider */}
      <div className="border-t my-6"></div>

      {/* Collapsible Sections */}
      <CollapsibleSection
        title="TASKS"
        isOpen={sections.tasks}
        onToggle={() => toggleSection("tasks")}
      />
      <CollapsibleSection
        title="COLLECTED FIELDS"
        isOpen={sections.fields}
        onToggle={() => toggleSection("fields")}
      />
      <CollapsibleSection
        title="LINKED TICKETS"
        count="2"
        isOpen={sections.linked}
        onToggle={() => toggleSection("linked")}
      />
      <CollapsibleSection
        title="HISTORY"
        isOpen={sections.history}
        onToggle={() => toggleSection("history")}
      />
    </aside>
  );
}

function CollapsibleSection({ title, count, isOpen, onToggle }) {
  return (
    <div className="mb-4">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gray-700 uppercase tracking-wide bg-white border rounded-lg hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          {title}
          {count && <span className="text-gray-500">{count}</span>}
        </div>
        <ChevronRight size={16} className={isOpen ? "rotate-90" : ""} />
      </button>
    </div>
  );
}
