import { useState } from "react";
import { Sliders, ChevronLeft, ChevronRight, Search } from "lucide-react";
import TicketFilters from "./TicketFilters";

export default function TicketList({ onToggleViews, showTicketViews }) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const tickets = [
    { id: "APPS-216", title: "soluta quam velit", date: "Jun 2", status: "To Do", priority: "high", assignees: 1, comments: 2 },
    { id: "OPS-102", title: "Laudantium neque veritatis", date: "Jun 2", status: "To Do", priority: "high", assignees: 1, comments: 0 },
    { id: "APPS-216", title: "molestiae saepe illum", date: "Jun 1", status: "To Do", priority: "high", assignees: 1, comments: 0 },
    { id: "APPS-216", title: "gnissimos maiores porro", date: "May 31", status: "To Do", priority: "medium", assignees: 1, comments: 0 },
    { id: "APPS-216", title: "hil porro repudiandae", date: "May 31", status: "To Do", priority: "medium", assignees: 1, comments: 0 },
    { id: "APPS-216", title: "spernatcur cumque ipsum", date: "May 30", status: "To Do", priority: "medium", assignees: 1, comments: 0 },
  ];

  return (
    <div className="bg-white border-r overflow-y-auto relative flex flex-col">
      {filtersOpen ? (
        <TicketFilters onClose={() => setFiltersOpen(false)} />
      ) : null}

      <div className="p-4 border-b font-medium flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleViews}
            className="p-1 text-gray-600 bg-gray-100 border border-gray-200 hover:bg-gray-200 rounded transition-colors"
            aria-label="Toggle ticket views"
          >
            {showTicketViews ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
          <span>My Tickets</span>
          <ChevronLeft size={16} className="text-gray-400" />
        </div>
        <button
          type="button"
          onClick={() => setFiltersOpen((prev) => !prev)}
          className="w-9 h-9 rounded-lg border border-gray-200 bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center justify-center transition-colors"
          aria-label="Toggle filters"
        >
          <Sliders size={18} />
        </button>
      </div>

      <div className="p-4 border-b flex-shrink-0">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search tickets"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {tickets.map((ticket, i) => (
          <div
            key={i}
            className={`p-4 border-b cursor-pointer transition-colors ${
              i === 1
                ? "bg-blue-50 border-l-4 border-blue-500"
                : "hover:bg-gray-50"
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{ticket.title}</div>
                <div className="text-xs text-gray-500 mt-1">{ticket.id}</div>
              </div>
              <div className="text-xs text-gray-400 whitespace-nowrap ml-2">{ticket.date}</div>
            </div>
            
            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 border border-gray-200 rounded text-xs text-gray-600">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                {ticket.status}
              </span>
              
              <div className="flex items-center gap-1 ml-auto">
                {ticket.priority === "high" && (
                  <>
                    <span className="w-2 h-2 rounded-full bg-red-400"></span>
                    <span className="w-4 h-4 rounded-full bg-gradient-to-r from-red-300 to-pink-300 flex items-center justify-center text-xs"></span>
                  </>
                )}
                {ticket.priority === "medium" && (
                  <span className="w-2 h-2 rounded-full bg-green-400"></span>
                )}
                {ticket.comments > 0 && (
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-red-100 text-red-600 text-xs font-medium">{ticket.comments}</span>
                )}
                {ticket.assignees > 0 && (
                  <span className="w-5 h-5 rounded-full bg-gradient-to-r from-red-300 to-pink-300"></span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
