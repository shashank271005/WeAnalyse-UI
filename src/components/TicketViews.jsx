export default function TicketViews() {
  return (
    <div className="bg-white border-r p-4 overflow-y-auto">
      
      <div className="text-xs font-semibold text-gray-500 mb-4">
        TICKET VIEWS
      </div>

      <ViewItem active name="My Tickets" count="9" />
      <ViewItem name="Past Due" count="4" />
      <ViewItem name="High Priority" count="11" />
      <ViewItem name="Unassigned" count="98" />
      <ViewItem name="All Tickets" count="2,192" />

      <div className="mt-8 text-xs font-semibold text-gray-500">
        LIVE CHATS
      </div>

      <div className="mt-4 text-xs font-semibold text-gray-500">
        BOARDS
      </div>
    </div>
  );
}

function ViewItem({ name, count, active }) {
  return (
    <div
      className={`flex justify-between items-center px-3 py-2 rounded-md text-sm mb-1 cursor-pointer ${
        active
          ? "bg-blue-600 text-white"
          : "hover:bg-gray-100 text-gray-700"
      }`}
    >
      <span>{name}</span>
      <span
        className={`text-xs px-2 py-0.5 rounded ${
          active ? "bg-blue-500" : "bg-gray-200"
        }`}
      >
        {count}
      </span>
    </div>
  );
}
