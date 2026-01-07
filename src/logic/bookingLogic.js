// src/logic/bookingLogic.js

// Travel time helpers
function horizontalTime(roomA, roomB) {
  return Math.abs(roomA.roomNumber - roomB.roomNumber);
}

function verticalTime(roomA, roomB) {
  return Math.abs(roomA.floor - roomB.floor) * 2;
}

function totalTravelTime(rooms) {
  if (rooms.length <= 1) return 0;

  let minRoom = rooms[0];
  let maxRoom = rooms[0];

  rooms.forEach((room) => {
    if (
      room.floor < minRoom.floor ||
      (room.floor === minRoom.floor &&
        room.roomNumber < minRoom.roomNumber)
    ) {
      minRoom = room;
    }

    if (
      room.floor > maxRoom.floor ||
      (room.floor === maxRoom.floor &&
        room.roomNumber > maxRoom.roomNumber)
    ) {
      maxRoom = room;
    }
  });

  return (
    horizontalTime(minRoom, maxRoom) +
    verticalTime(minRoom, maxRoom)
  );
}

// MAIN FUNCTION
export function bookRooms(rooms, requiredRooms) {
  const availableRooms = rooms.filter((r) => !r.isBooked);

  if (requiredRooms > 5 || requiredRooms <= 0) {
    return [];
  }

  if (availableRooms.length < requiredRooms) {
    return [];
  }

  // Group by floor
  const floors = {};
  availableRooms.forEach((room) => {
    if (!floors[room.floor]) floors[room.floor] = [];
    floors[room.floor].push(room);
  });

  // 1️⃣ Same floor priority
  for (const floor in floors) {
    if (floors[floor].length >= requiredRooms) {
      const sorted = floors[floor].sort(
        (a, b) => a.roomNumber - b.roomNumber
      );

      let bestSet = null;
      let bestTime = Infinity;

      for (let i = 0; i <= sorted.length - requiredRooms; i++) {
        const slice = sorted.slice(i, i + requiredRooms);
        const time = totalTravelTime(slice);

        if (time < bestTime) {
          bestTime = time;
          bestSet = slice;
        }
      }

      return bestSet;
    }
  }

  // 2️⃣ Cross-floor selection
  let bestCombination = null;
  let bestTime = Infinity;

  for (let i = 0; i < availableRooms.length; i++) {
    for (let j = i + requiredRooms; j <= availableRooms.length; j++) {
      const combo = availableRooms.slice(i, j);

      if (combo.length === requiredRooms) {
        const time = totalTravelTime(combo);

        if (time < bestTime) {
          bestTime = time;
          bestCombination = combo;
        }
      }
    }
  }

  return bestCombination || [];
}
