import React, { useState, useEffect } from 'react';
import { generateSeats } from '../../data/seatGenerator';
import { libraryData } from '../../data/libraryData';

export const SeatManagementView = () => {
  const [seats, setSeats] = useState(generateSeats());
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [filter, setFilter] = useState('all');

  const getSeatColor = (seat) => {
    if (seat.status === 'empty') return '#10b981';
    if (seat.status === 'morning-only') return '#fbbf24';
    if (seat.status === 'evening-only') return '#fb923c';
    if (seat.status === 'full-day') return '#3b82f6';
    if (seat.status === 'morning-evening') return '#ef4444';
    return '#e2e8f0';
  };

  const filteredSeats = seats.filter(seat => {
    if (filter === 'all') return true;
    if (filter === 'empty') return seat.status === 'empty';
    if (filter === 'morning') return seat.availableFor.includes('morning');
    if (filter === 'evening') return seat.availableFor.includes('evening');
    if (filter === 'fullday') return seat.availableFor.includes('fullday');
    if (filter === 'occupied') return !seat.availableFor.length;
    return true;
  });

  const stats = libraryData.dashboardStats;

  return (
    <div>
      <h2 style={{ marginBottom: '24px', fontSize: '2rem' }}>Seat Management</h2>

      {/* Seat Statistics */}
      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        <div className="card">
          <p>Total Seats</p>
          <h3>{stats.totalSeats}</h3>
        </div>
        <div className="card">
          <p>Occupied</p>
          <h3 style={{ color: '#3b82f6' }}>{stats.occupiedSeats}</h3>
        </div>
        <div className="card">
          <p>Available</p>
          <h3 style={{ color: '#10b981' }}>{stats.availableSeats}</h3>
        </div>
        <div className="card">
          <p>Shared Seats</p>
          <h3 style={{ color: '#ef4444' }}>{stats.sharedSeats}</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="filter-section">
          <button 
            className={`btn ${filter === 'all' ? 'primary' : 'outline'}`}
            onClick={() => setFilter('all')}
          >
            Show All
          </button>
          <button 
            className={`btn ${filter === 'empty' ? 'primary' : 'outline'}`}
            onClick={() => setFilter('empty')}
          >
            Completely Empty
          </button>
          <button 
            className={`btn ${filter === 'morning' ? 'primary' : 'outline'}`}
            onClick={() => setFilter('morning')}
          >
            Available for Morning
          </button>
          <button 
            className={`btn ${filter === 'evening' ? 'primary' : 'outline'}`}
            onClick={() => setFilter('evening')}
          >
            Available for Evening
          </button>
          <button 
            className={`btn ${filter === 'fullday' ? 'primary' : 'outline'}`}
            onClick={() => setFilter('fullday')}
          >
            Available for Full Day
          </button>
          <button 
            className={`btn ${filter === 'occupied' ? 'primary' : 'outline'}`}
            onClick={() => setFilter('occupied')}
          >
            Fully Occupied
          </button>
        </div>
      </div>

      {/* Seat Grid */}
      <div className="card">
        <h4 style={{ marginBottom: '16px' }}>Seat Layout</h4>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(10, 1fr)', 
          gap: '8px', 
          marginBottom: '16px' 
        }}>
          {filteredSeats.filter(s => s.row !== 'H').map(seat => (
            <div
              key={seat.seatNumber}
              className="seat-item"
              style={{
                background: getSeatColor(seat),
                color: seat.status === 'empty' ? '#000' : '#fff',
                cursor: 'pointer',
                padding: '12px 8px',
                borderRadius: '8px',
                textAlign: 'center',
                fontSize: '0.85rem',
                fontWeight: 600,
                border: seat.isGirlsRow ? '2px dashed #ec4899' : 'none',
                position: 'relative'
              }}
              onClick={() => setSelectedSeat(seat)}
              title={`${seat.seatNumber}${seat.morningStudent ? ' - ' + seat.morningStudent.name : ''}${seat.eveningStudent ? ' - ' + seat.eveningStudent.name : ''}${seat.fullDayStudent ? ' - Day: ' + seat.fullDayStudent.name : ''}`}
            >
              {seat.seatNumber}
              {seat.isGirlsRow && (
                <div style={{ fontSize: '0.7rem', opacity: '0.8' }}>♀</div>
              )}
            </div>
          ))}
        </div>

        {/* H Row (2 seats) */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(10, 1fr)', 
          gap: '8px' 
        }}>
          {filteredSeats.filter(s => s.row === 'H').map(seat => (
            <div
              key={seat.seatNumber}
              className="seat-item"
              style={{
                background: getSeatColor(seat),
                color: seat.status === 'empty' ? '#000' : '#fff',
                cursor: 'pointer',
                padding: '12px 8px',
                borderRadius: '8px',
                textAlign: 'center',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
              onClick={() => setSelectedSeat(seat)}
            >
              {seat.seatNumber}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="legend" style={{ marginTop: '20px' }}>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#10b981' }}></div>
            <span>Empty</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#fbbf24' }}></div>
            <span>Morning Only</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#fb923c' }}></div>
            <span>Evening Only</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#3b82f6' }}></div>
            <span>Full Day</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#ef4444' }}></div>
            <span>Fully Occupied</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#fce7f3', border: '2px dashed #ec4899' }}></div>
            <span>Girls Row</span>
          </div>
        </div>
      </div>

      {/* Seat Details Modal */}
      {selectedSeat && (
        <div className="modal-overlay" onClick={() => setSelectedSeat(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '20px' }}>Seat {selectedSeat.seatNumber}</h3>

            {selectedSeat.isGirlsRow && (
              <div className="badge purple" style={{ marginBottom: '16px' }}>
                Girls Row
              </div>
            )}

            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '12px' }}>Current Occupants</h4>

              {selectedSeat.fullDayStudent ? (
                <div style={{ padding: '12px', background: 'var(--bg-light)', borderRadius: '8px', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>{selectedSeat.fullDayStudent.name}</strong>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        Full Day Shift
                      </div>
                    </div>
                    <span className="badge purple">Full Day</span>
                  </div>
                </div>
              ) : (
                <>
                  {selectedSeat.morningStudent && (
                    <div style={{ padding: '12px', background: 'var(--bg-light)', borderRadius: '8px', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong>{selectedSeat.morningStudent.name}</strong>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            Morning Shift
                          </div>
                        </div>
                        <span className="badge info">Morning</span>
                      </div>
                    </div>
                  )}

                  {selectedSeat.eveningStudent && (
                    <div style={{ padding: '12px', background: 'var(--bg-light)', borderRadius: '8px', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong>{selectedSeat.eveningStudent.name}</strong>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            Evening Shift
                          </div>
                        </div>
                        <span className="badge warning">Evening</span>
                      </div>
                    </div>
                  )}

                  {!selectedSeat.morningStudent && !selectedSeat.eveningStudent && (
                    <div style={{ padding: '12px', background: 'var(--bg-light)', borderRadius: '8px', color: 'var(--text-muted)' }}>
                      No occupants
                    </div>
                  )}
                </>
              )}
            </div>

            {selectedSeat.availableFor.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Available For</h4>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {selectedSeat.availableFor.includes('morning') && (
                    <span className="badge info">Morning Shift</span>
                  )}
                  {selectedSeat.availableFor.includes('evening') && (
                    <span className="badge warning">Evening Shift</span>
                  )}
                  {selectedSeat.availableFor.includes('fullday') && (
                    <span className="badge purple">Full Day Shift</span>
                  )}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px' }}>
              {selectedSeat.availableFor.length > 0 && (
                <button className="btn primary">Assign Student</button>
              )}
              <button 
                className="btn outline"
                onClick={() => setSelectedSeat(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
