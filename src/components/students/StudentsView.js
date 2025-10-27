import React, { useState } from 'react';
import { libraryData } from '../../data/libraryData';
import { FiDownload, FiUserPlus, FiGrid, FiList, FiX } from 'react-icons/fi';

export const StudentsView = () => {
  const [students] = useState(libraryData.students);
  const [filter, setFilter] = useState({ status: 'all', shift: 'all', gender: 'all', search: '' });
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 10;
  
  const filteredStudents = students.filter(student => {
    if (filter.status !== 'all' && student.subscriptionStatus !== filter.status) return false;
    if (filter.shift !== 'all' && student.shift !== filter.shift) return false;
    if (filter.gender !== 'all' && student.gender !== filter.gender) return false;
    if (filter.search && 
        !student.name.toLowerCase().includes(filter.search.toLowerCase()) &&
        !student.phone.includes(filter.search) &&
        !student.seatNumber?.toLowerCase().includes(filter.search.toLowerCase())) {
      return false;
    }
    return true;
  });
  
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    return a.name.localeCompare(b.name);
  });
  
  const totalPages = Math.ceil(sortedStudents.length / studentsPerPage);
  const startIndex = (currentPage - 1) * studentsPerPage;
  const paginatedStudents = sortedStudents.slice(startIndex, startIndex + studentsPerPage);
  
  const activeCount = students.filter(s => s.subscriptionStatus === 'Active').length;
  const expiredCount = students.filter(s => s.subscriptionStatus === 'Expired').length;
  
  const exportToCSV = () => {
    const csvContent = [
      'Serial,Name,Gender,Age,Phone,Email,Seat,Shift,Status,Plan,Expiry',
      ...sortedStudents.map(s => 
        `${s.serialNumber},${s.name},${s.gender},${s.age},${s.phone},${s.email},${s.seatNumber || '-'},${s.shift},${s.subscriptionStatus},${s.subscriptionPlan},${s.subscriptionExpiryDate}`
      )
    ].join('\\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `students-${new Date().toISOString().split('T')}.csv`;
    a.click();
  };
  
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <h2 style={{ fontSize: '2rem' }}>Students ({sortedStudents.length})</h2>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button className="btn outline" onClick={exportToCSV}>
            <FiDownload style={{ width: 16, height: 16 }} /> Export CSV
          </button>
          <button className="btn primary">
            <FiUserPlus style={{ width: 16, height: 16 }} /> Add New Student
          </button>
        </div>
      </div>
      
      {/* Filters */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="filter-section">
          <input
            type="text"
            placeholder="Search by name, phone, or seat..."
            value={filter.search}
            onChange={(e) => {
              setFilter({ ...filter, search: e.target.value });
              setCurrentPage(1);
            }}
            style={{ minWidth: '250px' }}
          />
          
          <select 
            value={filter.status}
            onChange={(e) => {
              setFilter({ ...filter, status: e.target.value });
              setCurrentPage(1);
            }}
          >
            <option value="all">All Status</option>
            <option value="Active">Active ({activeCount})</option>
            <option value="Expired">Expired ({expiredCount})</option>
          </select>
          
          <select 
            value={filter.shift}
            onChange={(e) => {
              setFilter({ ...filter, shift: e.target.value });
              setCurrentPage(1);
            }}
          >
            <option value="all">All Shifts</option>
            <option value="Morning Shift">Morning Shift</option>
            <option value="Evening Shift">Evening Shift</option>
            <option value="Full Day Shift">Full Day Shift</option>
          </select>
          
          <select 
            value={filter.gender}
            onChange={(e) => {
              setFilter({ ...filter, gender: e.target.value });
              setCurrentPage(1);
            }}
          >
            <option value="all">All Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          
          <div style={{ display: 'flex', gap: '8px', background: 'var(--bg-light)', padding: '8px', borderRadius: '8px' }}>
            <button 
              className={`btn ${viewMode === 'grid' ? 'primary' : 'outline'}`}
              onClick={() => setViewMode('grid')}
              style={{ padding: '8px 16px' }}
            >
              <FiGrid style={{ width: 16, height: 16 }} />
            </button>
            <button 
              className={`btn ${viewMode === 'table' ? 'primary' : 'outline'}`}
              onClick={() => setViewMode('table')}
              style={{ padding: '8px 16px' }}
            >
              <FiList style={{ width: 16, height: 16 }} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Student Grid View */}
      {viewMode === 'grid' && (
        <div className="grid-responsive">
          {paginatedStudents.map(student => (
            <div 
              key={student.id} 
              className="card student-card"
              onClick={() => setSelectedStudent(student)}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', gap: '16px', marginBottom: '12px' }}>
                <img 
                  src={student.photo} 
                  alt={student.name}
                  style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: '4px', fontSize: '1.1rem', color : 'darkslategrey' }}>{student.name}</h4>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Serial: {student.serialNumber}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {student.seatNumber ? `Seat: ${student.seatNumber}` : 'No Seat Assigned'}
                  </div>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                <span className={`badge ${student.subscriptionStatus === 'Active' ? 'success' : 'alert'}`}>
                  {student.subscriptionStatus}
                </span>
                <span className={`badge ${student.shift === 'Morning Shift' ? 'info' : student.shift === 'Evening Shift' ? 'warning' : 'purple'}`}>
                  {student.shift}
                </span>
                <span className="badge" style={{ background: student.gender === 'Female' ? '#ec4899' : '#3b82f6' }}>
                  {student.gender}
                </span>
              </div>
              
              <div style={{ fontSize: '0.9rem', marginBottom: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Days Remaining</span>
                  <strong style={{ color: student.daysRemaining < 0 ? 'var(--danger-color)' : student.daysRemaining <= 7 ? 'var(--warning-color)' : 'var(--success-color)' }}>
                    {student.daysRemaining < 0 ? `${Math.abs(student.daysRemaining)} days overdue` : `${student.daysRemaining} days`}
                  </strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Phone</span>
                  <strong>{student.phone}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Student Table View */}
      {viewMode === 'table' && (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Serial</th>
                <th>Name</th>
                <th>Seat</th>
                <th>Shift</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Days Left</th>
              </tr>
            </thead>
            <tbody>
              {paginatedStudents.map(student => (
                <tr key={student.id} onClick={() => setSelectedStudent(student)} style={{ cursor: 'pointer' }}>
                  <td>{student.serialNumber}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <img 
                        src={student.photo} 
                        alt={student.name}
                        style={{ width: 32, height: 32, borderRadius: '50%' }}
                      />
                      <strong>{student.name}</strong>
                    </div>
                  </td>
                  <td>{student.seatNumber || '-'}</td>
                  <td>
                    <span className={`badge ${student.shift === 'Morning Shift' ? 'info' : student.shift === 'Evening Shift' ? 'warning' : 'purple'}`}>
                      {student.shift}
                    </span>
                  </td>
                  <td>{student.phone}</td>
                  <td>
                    <span className={`badge ${student.subscriptionStatus === 'Active' ? 'success' : 'alert'}`}>
                      {student.subscriptionStatus}
                    </span>
                  </td>
                  <td style={{ color: student.daysRemaining < 0 ? 'var(--danger-color)' : student.daysRemaining <= 7 ? 'var(--warning-color)' : 'var(--success-color)' }}>
                    {student.daysRemaining < 0 ? `${Math.abs(student.daysRemaining)} overdue` : student.daysRemaining}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              className={page === currentPage ? 'active' : ''}
              style={page === currentPage ? { background: 'var(--primary-color)', color: '#fff', borderColor: 'var(--primary-color)' } : {}}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
          
          <span style={{ marginLeft: '12px', color: 'var(--text-muted)' }}>
            Page {currentPage} of {totalPages}
          </span>
        </div>
      )}
      
      {/* Student Details Modal - FIXED LINE 278 */}
      {selectedStudent && (
        <div className="modal-overlay" onClick={() => setSelectedStudent(null)}>
          <div className="modal-content" style={{ maxWidth: '700px' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>Student Details - {selectedStudent.name}</h3>
              <button 
                onClick={() => setSelectedStudent(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem' }}
              >
                <FiX />
              </button>
            </div>
            
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
              <img 
                src={selectedStudent.photo} 
                alt={selectedStudent.name}
                style={{ width: 120, height: 120, borderRadius: '12px', objectFit: 'cover' }}
              />
              <div style={{ flex: 1 }}>
                <h4 style={{ marginBottom: '8px' }}>{selectedStudent.name}</h4>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  <span className={`badge ${selectedStudent.subscriptionStatus === 'Active' ? 'success' : 'alert'}`}>
                    {selectedStudent.subscriptionStatus}
                  </span>
                  <span className={`badge ${selectedStudent.shift === 'Morning Shift' ? 'info' : selectedStudent.shift === 'Evening Shift' ? 'warning' : 'purple'}`}>
                    {selectedStudent.shift}
                  </span>
                  <span className="badge" style={{ background: selectedStudent.gender === 'Female' ? '#ec4899' : '#3b82f6' }}>
                    {selectedStudent.gender}
                  </span>
                </div>
                <div style={{ fontSize: '0.9rem' }}>
                  <div><strong>Serial:</strong> {selectedStudent.serialNumber}</div>
                  <div><strong>Age:</strong> {selectedStudent.age} years</div>
                  <div><strong>Seat:</strong> {selectedStudent.seatNumber || 'Not assigned'}</div>
                </div>
              </div>
            </div>
            
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
              <h4 style={{ marginBottom: '12px' }}>Contact Information</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Phone</div>
                  <div style={{ fontWeight: 500 }}>{selectedStudent.phone}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Email</div>
                  <div style={{ fontWeight: 500 }}>{selectedStudent.email}</div>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Address</div>
                  <div style={{ fontWeight: 500 }}>{selectedStudent.address}</div>
                </div>
              </div>
              
              <h4 style={{ marginBottom: '12px' }}>Subscription Details</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Plan</div>
                  <div style={{ fontWeight: 500 }}>{selectedStudent.subscriptionPlan}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Start Date</div>
                  <div style={{ fontWeight: 500 }}>{selectedStudent.subscriptionStartDate}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Expiry Date</div>
                  <div style={{ fontWeight: 500 }}>{selectedStudent.subscriptionExpiryDate}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Days Remaining</div>
                  <div style={{ fontWeight: 500, color: selectedStudent.daysRemaining < 0 ? 'var(--danger-color)' : selectedStudent.daysRemaining <= 7 ? 'var(--warning-color)' : 'var(--success-color)' }}>
                    {selectedStudent.daysRemaining < 0 ? `${Math.abs(selectedStudent.daysRemaining)} days overdue` : `${selectedStudent.daysRemaining} days`}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Payment Mode</div>
                  <div style={{ fontWeight: 500 }}>{selectedStudent.paymentMode}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Amount Paid</div>
                  <div style={{ fontWeight: 500 }}>₹{selectedStudent.price.toLocaleString()}</div>
                </div>
              </div>
            </div>
            
            <div style={{ marginTop: '20px', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button className="btn outline" onClick={() => setSelectedStudent(null)}>
                Close
              </button>
              <button className="btn primary">
                Edit Student
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
