import React, { useState } from 'react';
import { generateSeats } from '../../data/seatGenerator';
import confetti from 'canvas-confetti';

export const AdmissionsView = ({onAddToast}) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', dateOfBirth: '', gender: '', phone: '', email: '', address: '',
    shift: '', plan: '', price: 0,
    seatNumber: '',
    paymentMode: '', amount: 0, transactionId: ''
  });

  const validateStep = () => {
    try {
      if (step === 1) {
        return formData.name && formData.dateOfBirth && formData.gender && formData.phone && formData.address;
      }
      if (step === 2) {
        return formData.shift && formData.plan && formData.price > 0;
      }
      if (step === 3) {
        return formData.seatNumber !== '';
      }
      if (step === 4) {
        return formData.paymentMode && formData.price > 0;
      }
      return true;
    } catch (error) {
      console.error('Validation error:', error);
      return false;
    }
  };

  const handleSubmit = () => {
    if (typeof confetti !== 'undefined') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
    onAddToast('success', 'check-circle', 'Admission completed successfully!');
    setTimeout(() => {
      setStep(1);
      setFormData({
        name: '', dateOfBirth: '', gender: '', phone: '', email: '', address: '',
        shift: '', plan: '', price: 0,
        seatNumber: '',
        paymentMode: '', amount: 0, transactionId: ''
      });
    }, 2000);
  };

  return (
    <div>
      <h2 style={{ marginBottom: '24px', fontSize: '2rem' }}>New Admission</h2>

      {/* Progress Indicator */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {[1, 2, 3, 4, 5, 6].map(s => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: s <= step ? 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))' : 'var(--border-color)',
                color: s <= step ? '#fff' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                transition: 'all 0.3s'
              }}>
                {s}
              </div>
              {s < 6 && (
                <div style={{
                  flex: 1,
                  height: 2,
                  background: s < step ? 'linear-gradient(90deg, var(--primary-color), var(--secondary-color))' : 'var(--border-color)',
                  margin: '0 8px',
                  transition: 'all 0.3s'
                }}></div>
              )}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '0.85rem' }}>
          <span style={{ color: step >= 1 ? 'var(--primary-color)' : 'var(--text-muted)', fontWeight: step === 1 ? 600 : 400 }}>Personal</span>
          <span style={{ color: step >= 2 ? 'var(--primary-color)' : 'var(--text-muted)', fontWeight: step === 2 ? 600 : 400 }}>Subscription</span>
          <span style={{ color: step >= 3 ? 'var(--primary-color)' : 'var(--text-muted)', fontWeight: step === 3 ? 600 : 400 }}>Seat</span>
          <span style={{ color: step >= 4 ? 'var(--primary-color)' : 'var(--text-muted)', fontWeight: step === 4 ? 600 : 400 }}>Payment</span>
          <span style={{ color: step >= 5 ? 'var(--primary-color)' : 'var(--text-muted)', fontWeight: step === 5 ? 600 : 400 }}>Documents</span>
          <span style={{ color: step >= 6 ? 'var(--primary-color)' : 'var(--text-muted)', fontWeight: step === 6 ? 600 : 400 }}>Review</span>
        </div>
      </div>

      {/* Step Content */}
      <div className="card">
        {step === 1 && (
          <div>
            <h3 style={{ marginBottom: '20px' }}>Personal Information</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Full Name *</label>
                <input type="text" className="form-control" placeholder="Enter full name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Date of Birth *</label>
                <input type="date" className="form-control" value={formData.dateOfBirth} onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Gender *</label>
                <select className="form-control" value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })}>
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Phone Number *</label>
                <input type="tel" className="form-control" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Email</label>
                <input type="email" className="form-control" placeholder="email@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Address *</label>
                <input type="text" className="form-control" placeholder="Enter address" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 style={{ marginBottom: '20px' }}>Subscription Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Shift *</label>
                <select className="form-control" value={formData.shift} onChange={(e) => {
                  setFormData({ ...formData, shift: e.target.value });
                }}>
                  <option value="">Select shift</option>
                  <option value="Morning Shift">Morning Shift (7AM-2PM)</option>
                  <option value="Evening Shift">Evening Shift (2PM-10PM)</option>
                  <option value="Full Day Shift">Full Day Shift (7AM-10PM)</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Plan *</label>
                <select className="form-control" value={formData.plan} onChange={(e) => {
                  const plan = e.target.value;
                  let price = 0;
                  if (formData.shift === 'Full Day Shift') {
                    if (plan === '1 Month') price = 1000;
                    if (plan === '3 Months') price = 2800;
                    if (plan === '6 Months') price = 5400;
                    if (plan === '1 Year') price = 10000;
                  } else {
                    if (plan === '1 Month') price = 600;
                    if (plan === '3 Months') price = 1700;
                    if (plan === '6 Months') price = 3200;
                    if (plan === '1 Year') price = 6000;
                  }
                  setFormData({ ...formData, plan, price });
                }}>
                  <option value="">Select plan</option>
                  <option value="1 Month">1 Month</option>
                  <option value="3 Months">3 Months</option>
                  <option value="6 Months">6 Months</option>
                  <option value="1 Year">1 Year</option>
                </select>
              </div>
            </div>
            {formData.price > 0 && (
              <div style={{ marginTop: '20px', padding: '16px', background: 'var(--bg-light)', borderRadius: '8px' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-color)' }}>
                  Total: ₹{formData.price.toLocaleString()}
                </div>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 style={{ marginBottom: '20px' }}>Seat Assignment</h3>
            <p style={{ marginBottom: '16px', color: 'var(--text-muted)' }}>Select an available seat for {formData.shift}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))', gap: '8px' }}>
              {generateSeats().filter(seat => {
                if (formData.shift === 'Morning Shift') return seat.availableFor.includes('morning');
                if (formData.shift === 'Evening Shift') return seat.availableFor.includes('evening');
                if (formData.shift === 'Full Day Shift') return seat.availableFor.includes('fullday');
                return false;
              }).map(seat => (
                <div
                  key={seat.seatNumber}
                  onClick={() => setFormData({ ...formData, seatNumber: seat.seatNumber })}
                  style={{
                    padding: '12px 8px',
                    borderRadius: '8px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    fontWeight: 600,
                    border: formData.seatNumber === seat.seatNumber ? '3px solid var(--primary-color)' : '2px solid var(--border-color)',
                    background: formData.seatNumber === seat.seatNumber ? 'var(--primary-color)' : 'var(--bg-light)',
                    color: formData.seatNumber === seat.seatNumber ? '#fff' : 'var(--text-color)',
                    transition: 'all 0.2s'
                  }}
                >
                  {seat.seatNumber}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 style={{ marginBottom: '20px' }}>Payment Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Payment Mode *</label>
                <select className="form-control" value={formData.paymentMode} onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value })}>
                  <option value="">Select mode</option>
                  <option value="Cash">Cash</option>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                  <option value="Net Banking">Net Banking</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Amount *</label>
                <input type="number" className="form-control" value={formData.price} readOnly />
              </div>
              {formData.paymentMode !== 'Cash' && (
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Transaction ID</label>
                  <input type="text" className="form-control" placeholder="Enter transaction ID" value={formData.transactionId} onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })} />
                </div>
              )}
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <h3 style={{ marginBottom: '20px' }}>Documents Upload</h3>
            <div style={{ display: 'grid', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Aadhar Card *</label>
                <input type="file" className="form-control" accept="image/*,.pdf" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Photo *</label>
                <input type="file" className="form-control" accept="image/*" />
              </div>
            </div>
          </div>
        )}

        {step === 6 && (
          <div>
            <h3 style={{ marginBottom: '20px' }}>Review &amp; Confirm</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Name</h4>
                <p style={{ fontWeight: 500 }}>{formData.name || '-'}</p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Phone</h4>
                <p style={{ fontWeight: 500 }}>{formData.phone || '-'}</p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Shift</h4>
                <p style={{ fontWeight: 500 }}>{formData.shift || '-'}</p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Plan</h4>
                <p style={{ fontWeight: 500 }}>{formData.plan || '-'}</p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Seat Number</h4>
                <p style={{ fontWeight: 500 }}>{formData.seatNumber || '-'}</p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Amount</h4>
                <p style={{ fontWeight: 500, fontSize: '1.2rem', color: 'var(--primary-color)' }}>₹{formData.price.toLocaleString()}</p>
              </div>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border-color)' }}>
          {step > 1 && (
            <button className="btn outline" onClick={() => setStep(step - 1)}>Previous</button>
          )}
          {step < 6 ? (
            <button className="btn primary" onClick={() => {
              if (validateStep()) {
                setStep(step + 1);
              } else {
                if (onAddToast) onAddToast('error', 'alert-circle', 'Please fill all required fields correctly');
              }
            }}>Next</button>
          ) : (
            <button className="btn primary" onClick={handleSubmit}>Complete Admission</button>
          )}
        </div>
      </div>
    </div>
  );
};
