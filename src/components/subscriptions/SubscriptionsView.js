import {useState} from 'react';
import { libraryData } from '../../data/libraryData';

export const SubscriptionsView = () => {
  const [tab, setTab] = useState('active');
  const [students, setStudents] = useState(libraryData.students);
  const [renewingStudent, setRenewingStudent] = useState(null);
  const [pausingStudent, setPausingStudent] = useState(null);
  const [cancelingStudent, setCancelingStudent] = useState(null);

  const activeStudents = students.filter(s => s.subscriptionStatus === 'Active' && s.daysRemaining > 7);
  const expiringStudents = students.filter(s => s.subscriptionStatus === 'Active' && s.daysRemaining <= 7 && s.daysRemaining > 0);
  const expiredStudents = students.filter(s => s.subscriptionStatus === 'Expired' || s.daysRemaining < 0);

  const displayStudents = tab === 'active' ? activeStudents : tab === 'expiring' ? expiringStudents : expiredStudents;

  return (
    <div>
      <h2 style={{ marginBottom: '24px', fontSize: '2rem' }}>Subscriptions</h2>

      {/* Summary Cards */}
      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        <div className="card" style={{ cursor: 'pointer' }} onClick={() => setTab('active')}>
          <p>Active</p>
          <h3 style={{ color: 'var(--success-color)' }}>{activeStudents.length}</h3>
        </div>
        <div className="card" style={{ cursor: 'pointer' }} onClick={() => setTab('expiring')}>
          <p>Expiring Soon</p>
          <h3 style={{ color: 'var(--warning-color)' }}>{expiringStudents.length}</h3>
        </div>
        <div className="card" style={{ cursor: 'pointer' }} onClick={() => setTab('expired')}>
          <p>Expired</p>
          <h3 style={{ color: 'var(--danger-color)' }}>{expiredStudents.length}</h3>
        </div>
        <div className="card">
          <p>Total Students</p>
          <h3>{students.length}</h3>
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-nav">
        <button className={`tab-button ${tab === 'active' ? 'active' : ''}`} onClick={() => setTab('active')}>
          <i data-feather="check-circle" style={{ width: 16, height: 16 }}></i>
          Active ({activeStudents.length})
        </button>
        <button className={`tab-button ${tab === 'expiring' ? 'active' : ''}`} onClick={() => setTab('expiring')}>
          <i data-feather="alert-circle" style={{ width: 16, height: 16 }}></i>
          Expiring Soon ({expiringStudents.length})
        </button>
        <button className={`tab-button ${tab === 'expired' ? 'active' : ''}`} onClick={() => setTab('expired')}>
          <i data-feather="x-circle" style={{ width: 16, height: 16 }}></i>
          Expired ({expiredStudents.length})
        </button>
      </div>

      {/* Subscriptions List */}
      <div className="grid-responsive">
        {displayStudents.map(student => (
          <div key={student.id} className="card">
            <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
              <img src={student.photo} alt={student.name} style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <h4 style={{ marginBottom: '4px' }}>{student.name}</h4>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{student.shift}</div>
              </div>
            </div>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Plan:</span>
                <strong>{student.subscriptionPlan}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Expires:</span>
                <strong>{new Date(student.subscriptionExpiryDate).toLocaleDateString('en-IN')}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Days Remaining:</span>
                <strong style={{
                  color: student.daysRemaining < 0 ? 'var(--danger-color)' : student.daysRemaining <= 7 ? 'var(--warning-color)' : 'var(--success-color)'
                }}>
                  {student.daysRemaining < 0 ? `${Math.abs(student.daysRemaining)} days overdue` : `${student.daysRemaining} days`}
                </strong>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn primary" style={{ flex: 1 }} onClick={() => setRenewingStudent(student)}>
                <i data-feather="refresh-cw" style={{ width: 16, height: 16 }}></i>
                Renew
              </button>
              {student.subscriptionStatus === 'Active' && (
                <button className="btn outline" style={{ flex: 1 }} onClick={() => setPausingStudent(student)}>Pause</button>
              )}
              <button className="btn" style={{ flex: 1, background: 'var(--danger-color)', color: '#fff' }} onClick={() => setCancelingStudent(student)}>Cancel</button>
            </div>
          </div>
        ))}
      </div>

      {displayStudents.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <i data-feather="inbox" style={{ width: 48, height: 48, margin: '0 auto 16px', color: 'var(--text-muted)' }}></i>
          <p style={{ color: 'var(--text-muted)' }}>No subscriptions in this category.</p>
        </div>
      )}

      {/* Renew Subscription Modal */}
      {renewingStudent && (
        <div className="modal-overlay" onClick={() => setRenewingStudent(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '20px' }}>Renew Subscription - {renewingStudent.name}</h3>
            <div style={{ padding: '16px', background: 'var(--bg-light)', borderRadius: '8px', marginBottom: '20px' }}>
              <div style={{ marginBottom: '12px' }}>
                <strong>Current Plan:</strong> {renewingStudent.subscriptionPlan}
              </div>
              <div style={{ marginBottom: '12px' }}>
                <strong>Current Expiry:</strong> {new Date(renewingStudent.subscriptionExpiryDate).toLocaleDateString('en-IN')}
              </div>
              <div>
                <strong>Days Remaining:</strong> <span style={{ color: renewingStudent.daysRemaining < 0 ? 'var(--danger-color)' : 'var(--warning-color)' }}>
                  {renewingStudent.daysRemaining < 0 ? `${Math.abs(renewingStudent.daysRemaining)} days overdue` : `${renewingStudent.daysRemaining} days`}
                </span>
              </div>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const plan = formData.get('plan');
              const amount = parseInt(formData.get('amount'));
              const newExpiry = new Date();
              if (plan === '1 Month') newExpiry.setMonth(newExpiry.getMonth() + 1);
              else if (plan === '3 Months') newExpiry.setMonth(newExpiry.getMonth() + 3);
              else if (plan === '6 Months') newExpiry.setMonth(newExpiry.getMonth() + 6);
              else if (plan === '1 Year') newExpiry.setFullYear(newExpiry.getFullYear() + 1);
              
              setStudents(students.map(s => s.id === renewingStudent.id ? {
                ...s,
                subscriptionPlan: plan,
                subscriptionStatus: 'Active',
                subscriptionStartDate: new Date().toISOString().split('T')[0],
                subscriptionExpiryDate: newExpiry.toISOString().split('T')[0],
                daysRemaining: Math.ceil((newExpiry - new Date()) / (1000 * 60 * 60 * 24)),
                price: amount
              } : s));
              setRenewingStudent(null);
            }}>
              <div style={{ display: 'grid', gap: '16px', marginBottom: '24px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>New Plan *</label>
                  <select name="plan" className="form-control" required>
                    <option value="1 Month">1 Month</option>
                    <option value="3 Months">3 Months (5% discount)</option>
                    <option value="6 Months">6 Months (10% discount)</option>
                    <option value="1 Year">1 Year (15% discount)</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Amount *</label>
                  <input type="number" name="amount" className="form-control" defaultValue={renewingStudent.shift === 'Full Day Shift' ? 1000 : 600} required />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Payment Mode *</label>
                  <select name="paymentMode" className="form-control" required>
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI</option>
                    <option value="Card">Card</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" className="btn primary">
                  <i data-feather="refresh-cw" style={{ width: 16, height: 16 }}></i>
                  Renew Subscription
                </button>
                <button type="button" className="btn outline" onClick={() => setRenewingStudent(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pause Subscription Modal */}
      {pausingStudent && (
        <div className="modal-overlay" onClick={() => setPausingStudent(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '20px' }}>Pause Subscription - {pausingStudent.name}</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              setPausingStudent(null);
            }}>
              <div style={{ display: 'grid', gap: '16px', marginBottom: '24px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Pause Start Date *</label>
                  <input type="date" className="form-control" required />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Duration (days) *</label>
                  <input type="number" className="form-control" min="1" max="90" placeholder="Number of days" required />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Reason</label>
                  <textarea className="form-control" rows="3" placeholder="Optional reason for pause"></textarea>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" className="btn primary">Pause Subscription</button>
                <button type="button" className="btn outline" onClick={() => setPausingStudent(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Cancel Subscription Modal */}
      {cancelingStudent && (
        <div className="modal-overlay" onClick={() => setCancelingStudent(null)}>
          <div className="modal-content" style={{ maxWidth: '500px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '20px', color: 'var(--danger-color)' }}>Cancel Subscription</h3>
            <p style={{ marginBottom: '24px' }}>Are you sure you want to cancel the subscription for <strong>{cancelingStudent.name}</strong>?</p>
            <div style={{ padding: '16px', background: 'var(--bg-light)', borderRadius: '8px', marginBottom: '20px' }}>
              <div style={{ marginBottom: '8px' }}><strong>Current Plan:</strong> {cancelingStudent.subscriptionPlan}</div>
              <div style={{ marginBottom: '8px' }}><strong>Days Remaining:</strong> {cancelingStudent.daysRemaining}</div>
              <div><strong>Seat:</strong> {cancelingStudent.seatNumber || 'Not assigned'}</div>
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button className="btn outline" onClick={() => setCancelingStudent(null)}>Keep Active</button>
              <button className="btn" style={{ background: 'var(--danger-color)', color: '#fff' }} onClick={() => {
                setStudents(students.map(s => s.id === cancelingStudent.id ? {...s, subscriptionStatus: 'Cancelled'} : s));
                setCancelingStudent(null);
              }}>
                Cancel Subscription
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
