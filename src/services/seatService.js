import api from './api';
export const seatService = {
// Get all seats
getAllSeats: async () => {
const response = await api.get('/seats');
return response.data;
},
// Get seat statistics
getSeatStats: async () => {
const response = await api.get('/seats/stats');
return response.data;
},
// Assign seat
assignSeat: async (seatData) => {
const response = await api.post('/seats/assign', seatData);
return response.data;
},
// Remove from seat
removeSeat: async (seatData) => {
const response = await api.post('/seats/remove', seatData);
return response.data;
},
// Initialize seats
initializeSeats: async () => {
const response = await api.post('/seats/initialize');
return response.data;
}
};