import { X } from "lucide-react";

export default function TicketFilters({ onClose }) {
  return (
    <div className="fixed top-24 left-[360px] w-[360px] bg-white rounded-xl shadow-2xl z-50 border p-6 animate-fade">
      
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold text-gray-700">Ticket Filters</h3>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 text-sm text-gray-600 bg-gray-100 border border-gray-200 rounded-lg hover:bg-gray-200 transition-colors font-medium">
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-md border border-gray-200 bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center justify-center transition-colors"
            aria-label="Close filters"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <FilterSelect label="Project" />
        <FilterSelect label="Type" />
        <FilterSelect label="Status" />
        <FilterSelect label="Assignee" />

        <button className="px-3 py-1.5 text-blue-600 bg-blue-50 border border-blue-200 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">
          + More
        </button>
      </div>

      <div className="mt-6 border-t pt-4 flex gap-3">
        <input
          placeholder="Name this view..."
          className="flex-1 border rounded-lg px-3 py-2 text-sm"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
          Save new view
        </button>
      </div>
    </div>
  );
}

function FilterSelect({ label }) {
  return (
    <div>
      <label className="text-xs text-gray-500 block mb-1">
        {label}
      </label>
      <select className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none">
        <option>All</option>
      </select>
    </div>
  );
}
