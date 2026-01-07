import React from "react";
import Floor from "./Floor";

function Hotel({ rooms }) {
  // Group rooms by floor
  const floors = {};

  rooms.forEach((room) => {
    if (!floors[room.floor]) {
      floors[room.floor] = [];
    }
    floors[room.floor].push(room);
  });

  return (
    <div className="hotel">
      {Object.keys(floors)
        .sort((a, b) => a - b)
        .map((floorNumber) => (
          <Floor
            key={floorNumber}
            floorNumber={floorNumber}
            rooms={floors[floorNumber]}
          />
        ))}
    </div>
  );
}

export default Hotel;
