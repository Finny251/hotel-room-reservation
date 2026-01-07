import React from "react";
import Room from "./Room";

function Floor({ floorNumber, rooms }) {
  return (
    <div className="floor">
      <div className="lift">LIFT</div>

      <div className="rooms">
        {rooms.map((room) => (
          <Room key={room.roomNumber} room={room} />
        ))}
      </div>
    </div>
  );
}

export default Floor;
