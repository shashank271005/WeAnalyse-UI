import {
  Home,
  Inbox,
  Users,
  Layers,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-16 bg-[#0e3a7a] flex flex-col items-center py-6 gap-6 text-white">
      <Home size={20} />
      <Inbox size={20} />
      <Users size={20} />
      <Layers size={20} />
      <Settings size={20} />
    </div>
  );
}
