import { libraryData } from './libraryData';

export const generateSeats = () => {
  const seats = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  
  for (let row of rows) {
    const maxSeats = row === 'H' ? 2 : 10;
    
    for (let col = 1; col <= maxSeats; col++) {
      const seatNumber = `${row}${col}`;
      
      const morningStudent = libraryData.students.find(
        s => s.seatNumber === seatNumber && s.shift === "Morning Shift"
      );
      const eveningStudent = libraryData.students.find(
        s => s.seatNumber === seatNumber && s.shift === "Evening Shift"
      );
      const fullDayStudent = libraryData.students.find(
        s => s.seatNumber === seatNumber && s.shift === "Full Day Shift"
      );
      
      let status = 'empty';
      let availableFor = ['morning', 'evening', 'fullday'];
      
      if (fullDayStudent) {
        status = 'full-day';
        availableFor = [];
      } else if (morningStudent && eveningStudent) {
        status = 'morning-evening';
        availableFor = [];
      } else if (morningStudent) {
        status = 'morning-only';
        availableFor = ['evening'];
      } else if (eveningStudent) {
        status = 'evening-only';
        availableFor = ['morning'];
      }
      
      seats.push({
        seatNumber,
        row,
        col,
        morningStudent: morningStudent || null,
        eveningStudent: eveningStudent || null,
        fullDayStudent: fullDayStudent || null,
        status,
        availableFor,
        isGirlsRow: row === 'A',
        isOccupied: !!(morningStudent || eveningStudent || fullDayStudent)
      });
    }
  }
  
  return seats;
};
