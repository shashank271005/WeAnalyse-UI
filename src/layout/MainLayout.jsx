import Topbar from "../components/Topbar";
import IconRail from "../components/IconRail";
import TicketViews from "../components/TicketViews";
import TicketList from "../components/TicketList";
import TicketDetail from "../components/TicketDetail";
import RightPanel from "../components/RightPanel";
import { useState } from "react";

export default function MainLayout() {
  const [showTicketViews, setShowTicketViews] = useState(true);

  return (
    <div className="h-screen w-screen bg-[#f3f6fb] flex flex-col">
      <Topbar />

      <div className="flex-1 grid overflow-hidden" style={{
        gridTemplateColumns: showTicketViews 
          ? "64px 240px 320px 1fr 360px" 
          : "64px 320px 1fr 360px"
      }}>
        <IconRail />
        {showTicketViews && <TicketViews />}
        <TicketList onToggleViews={() => setShowTicketViews(!showTicketViews)} showTicketViews={showTicketViews} />
        <TicketDetail />
        <RightPanel />
      </div>
    </div>
  );
}
