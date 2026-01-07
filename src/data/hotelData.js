export function createHotelRooms() {
  const rooms = [];

  // Floors 1 to 9 (10 rooms each)
  for (let floor = 1; floor <= 9; floor++) {
    for (let i = 1; i <= 10; i++) {
      rooms.push({
        floor: floor,
        roomNumber: floor * 100 + i,
        isBooked: false,
      });
    }
  }
  for (let i = 1; i <= 7; i++) {
    rooms.push({
      floor: 10,
      roomNumber: 1000 + i,
      isBooked: false,
    });
  }

  return rooms;
}
