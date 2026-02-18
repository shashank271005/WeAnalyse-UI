export default function Topbar() {
  return (
    <div className="h-14 bg-gradient-to-r from-[#0d3a7a] to-[#0a2f63] flex items-center justify-between px-6 text-white">
      
      <div className="flex items-center gap-4">
        <div className="w-9 h-9 bg-white rounded-md flex items-center justify-center text-[#0d3a7a] font-bold">
          C
        </div>
        <span className="text-lg font-semibold">Helpdesk</span>
      </div>

      <div className="w-[400px] bg-[#123f85] rounded-md px-4 py-2 text-sm opacity-90">
        Search Capacity...
      </div>

      <div className="flex items-center gap-4">
        <button className="bg-blue-500 px-4 py-2 rounded-md text-sm font-medium">
          Create
        </button>
        <div className="w-8 h-8 bg-orange-400 rounded-full"></div>
      </div>
    </div>
  );
}
