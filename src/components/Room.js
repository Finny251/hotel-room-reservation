import React from "react";

function Room({ room }) {
  let className = "room available";

  if (room.isBooked) className = "room booked";
  if (room.isNew) className = "room new";

  return <div className={className}>{room.roomNumber}</div>;
}

export default Room;
