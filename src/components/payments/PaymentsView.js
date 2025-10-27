import {useState} from 'react';
import { libraryData } from '../../data/libraryData';

const downloadSVG = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-download" style={{width: "14px", height:"14px"}}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>;
const editSVG = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-edit" style={{width: "14px", height:"14px"}}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>;
const deleteSVG = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-trash-2" style={{width: "14px", height:"14px"}}><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>;

export const PaymentsView = () => {
  const [payments, setPayments] = useState(libraryData.students.filter(s => s.paymentDate).map((s, idx) => ({
    id: idx + 1,
    date: s.paymentDate || s.subscriptionStartDate,
    studentName: s.name,
    amount: s.price,
    mode: s.paymentMode,
    transactionId: s.paymentMode === 'UPI' ? `UPI${Math.random().toString(36).substring(7).toUpperCase()}` : '-',
    status: s.unpaidAmount > 0 ? 'Unpaid' : 'Paid'
  })));
  const [filter, setFilter] = useState({ search: '', mode: 'all' });
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [deletingPayment, setDeletingPayment] = useState(null);

  const handleEditPayment = (payment) => {
    try {
      setEditingPayment({...payment});
    } catch (error) {
      console.error('Error editing payment:', error);
    }
  };

  const handleDeletePayment = (payment) => {
    try {
      setDeletingPayment(payment);
    } catch (error) {
      console.error('Error deleting payment:', error);
    }
  };

  const handleSaveEdit = () => {
    try {
      setPayments(payments.map(p => p.id === editingPayment.id ? editingPayment : p));
      setEditingPayment(null);
    } catch (error) {
      console.error('Error saving payment edit:', error);
    }
  };

  const confirmDelete = () => {
    try {
      setPayments(payments.filter(p => p.id !== deletingPayment.id));
      setDeletingPayment(null);
    } catch (error) {
      console.error('Error confirming delete:', error);
    }
  };

  const handleAddPayment = (newPayment) => {
    try {
      const payment = {
        ...newPayment,
        id: payments.length + 1
      };
      setPayments([...payments, payment]);
      setShowAddPayment(false);
    } catch (error) {
      console.error('Error adding payment:', error);
    }
  };

  const filteredPayments = payments.filter(payment => {
    if (filter.search && !payment.studentName.toLowerCase().includes(filter.search.toLowerCase())) return false;
    if (filter.mode !== 'all' && payment.mode !== filter.mode) return false;
    return true;
  });

  const totalCollected = payments.reduce((sum, p) => sum + (p.status === 'Paid' ? p.amount : 0), 0);
  const upiPayments = payments.filter(p => p.mode === 'UPI' && p.status === 'Paid');
  const cashPayments = payments.filter(p => p.mode === 'Cash' && p.status === 'Paid');
  const unpaidAmount = payments.reduce((sum, p) => sum + (p.status === 'Unpaid' ? p.amount : 0), 0);

  return (
    <div>
      <h2 style={{ marginBottom: '24px', fontSize: '2rem' }}>Payments</h2>

      {/* Summary Cards */}
      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        <div className="card">
          <p>Total Collected</p>
          <h3>₹{totalCollected.toLocaleString()}</h3>
        </div>
        <div className="card">
          <p>UPI Payments</p>
          <h3>₹{upiPayments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}</h3>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>{upiPayments.length} transactions</div>
        </div>
        <div className="card">
          <p>Cash Payments</p>
          <h3>₹{cashPayments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}</h3>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>{cashPayments.length} transactions</div>
        </div>
        <div className="card">
          <p>Unpaid Amount</p>
          <h3 style={{ color: 'var(--danger-color)' }}>₹{unpaidAmount.toLocaleString()}</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="filter-section">
          <input
            type="text"
            placeholder="Search by student name..."
            value={filter.search}
            onChange={(e) => setFilter({ ...filter, search: e.target.value })}
            style={{ minWidth: '250px' }}
          />
          <select value={filter.mode} onChange={(e) => setFilter({ ...filter, mode: e.target.value })}>
            <option value="all">All Payment Modes</option>
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Card">Card</option>
            <option value="Net Banking">Net Banking</option>
          </select>
          <button className="btn primary" onClick={() => setShowAddPayment(true)}>
            <i data-feather="plus" style={{ width: 16, height: 16 }}></i>
            Add Payment
          </button>
        </div>
      </div>

      {/* Payment History Table */}
      <div className="card">
        <h4 style={{ marginBottom: '16px' }}>Payment History</h4>
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Student Name</th>
              <th>Amount</th>
              <th>Mode</th>
              <th>Transaction ID</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map(payment => (
              <tr key={payment.id}>
                <td>{new Date(payment.date).toLocaleDateString('en-IN')}</td>
                <td style={{ fontWeight: 500 }}>{payment.studentName}</td>
                <td style={{ fontWeight: 600 }}>₹{payment.amount.toLocaleString()}</td>
                <td>
                  <span className={`badge ${payment.mode === 'UPI' ? 'info' : payment.mode === 'Cash' ? 'success' : 'purple'}`}>
                    {payment.mode}
                  </span>
                </td>
                <td>{payment.transactionId}</td>
                <td>
                  <span className={`badge ${payment.status === 'Paid' ? 'success' : 'warning'}`}>
                    {payment.status}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button className="btn outline" style={{ padding: '4px 8px', fontSize: '0.8rem' }} title="Download Receipt">
                      <i data-feather="download" style={{ width: 14, height: 14 }}></i>
                      {downloadSVG}
                    </button>
                    <button className="btn primary" style={{ padding: '4px 8px', fontSize: '0.8rem' }} onClick={() => handleEditPayment(payment)} title="Edit">
                      <i data-feather="edit" style={{ width: 14, height: 14 }}></i>
                      {editSVG}
                    </button>
                    <button className="btn" style={{ padding: '4px 8px', fontSize: '0.8rem', background: 'var(--danger-color)', color: '#fff' }} onClick={() => handleDeletePayment(payment)} title="Delete">
                      <i data-feather="trash-2" style={{ width: 14, height: 14 }}></i>
                      {deleteSVG}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Payment Modal */}
      {showAddPayment && (
        <div className="modal-overlay" onClick={() => setShowAddPayment(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '20px' }}>Add New Payment</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              handleAddPayment({
                date: formData.get('date'),
                studentName: formData.get('student'),
                amount: parseInt(formData.get('amount')),
                mode: formData.get('mode'),
                transactionId: formData.get('transactionId') || '-',
                status: 'Paid'
              });
            }}>
              <div style={{ display: 'grid', gap: '16px', marginBottom: '24px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Student *</label>
                  <select name="student" className="form-control" required>
                    <option value="">Select student...</option>
                    {libraryData.students.map(s => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Amount *</label>
                  <input type="number" name="amount" className="form-control" required />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Payment Mode *</label>
                  <select name="mode" className="form-control" required>
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI</option>
                    <option value="Card">Card</option>
                    <option value="Net Banking">Net Banking</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Transaction ID</label>
                  <input type="text" name="transactionId" className="form-control" />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Payment Date *</label>
                  <input type="date" name="date" className="form-control" defaultValue={new Date().toISOString().split('T')[0]} required />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" className="btn primary">
                  <i data-feather="plus" style={{ width: 16, height: 16 }}></i>
                  Add Payment
                </button>
                <button type="button" className="btn outline" onClick={() => setShowAddPayment(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Payment Modal */}
      {editingPayment && (
        <div className="modal-overlay" onClick={() => setEditingPayment(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '20px' }}>Edit Payment</h3>
            <div style={{ display: 'grid', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Amount *</label>
                <input type="number" className="form-control" value={editingPayment.amount} onChange={(e) => setEditingPayment({...editingPayment, amount: parseInt(e.target.value)})} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Payment Mode *</label>
                <select className="form-control" value={editingPayment.mode} onChange={(e) => setEditingPayment({...editingPayment, mode: e.target.value})}>
                  <option value="Cash">Cash</option>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                  <option value="Net Banking">Net Banking</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Transaction ID</label>
                <input type="text" className="form-control" value={editingPayment.transactionId} onChange={(e) => setEditingPayment({...editingPayment, transactionId: e.target.value})} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Payment Date *</label>
                <input type="date" className="form-control" value={editingPayment.date} onChange={(e) => setEditingPayment({...editingPayment, date: e.target.value})} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn primary" onClick={handleSaveEdit}>
                <i data-feather="save" style={{ width: 16, height: 16 }}></i>
                Save Changes
              </button>
              <button className="btn outline" onClick={() => setEditingPayment(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Payment Modal */}
      {deletingPayment && (
        <div className="modal-overlay" onClick={() => setDeletingPayment(null)}>
          <div className="modal-content" style={{ maxWidth: '500px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '20px', color: 'var(--danger-color)' }}>Confirm Delete</h3>
            <p style={{ marginBottom: '24px' }}>Are you sure you want to delete this payment record for <strong>{deletingPayment.studentName}</strong>?</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button className="btn outline" onClick={() => setDeletingPayment(null)}>Cancel</button>
              <button className="btn" style={{ background: 'var(--danger-color)', color: '#fff' }} onClick={confirmDelete}>
                <i data-feather="trash-2" style={{ width: 16, height: 16 }}></i>
                Delete Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
