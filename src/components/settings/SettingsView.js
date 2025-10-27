import {useState} from 'react';
import confetti from 'canvas-confetti';


export const SettingsView = () => {
    const [settings, setSettings] = useState({
    libraryName: 'Shubhashish Library',
    tagline: 'With You In Every Step Of Success',
    phone: '+91 88244 95969',
    email: 'info@shubhashishlibrary.com',
    address: 'Ground Floor, near Veerangna Haadi Rani Circle, Plot No. 29, Sector E, Shrinath Puram, Kota, Rajasthan 324010',
    morningShiftStart: '07:00',
    morningShiftEnd: '14:00',
    eveningShiftStart: '14:00',
    eveningShiftEnd: '22:00',
    morningPrice: 600,
    eveningPrice: 600,
    fullDayPrice: 1000,
    discount3M: 5,
    discount6M: 10,
    discount1Y: 15,
    whatsappEnabled: true,
    emailEnabled: true,
    smsEnabled: false,
    reminder7Days: true,
    reminder3Days: true,
    reminderExpiry: true,
    reminderAfter: true
  });

  const handleSaveSettings = () => {
    try {
      if (typeof confetti !== 'undefined') {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
      alert('Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Error saving settings. Please try again.');
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '24px', fontSize: '2rem' }}>Settings</h2>

      {/* Library Information */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '20px' }}>Library Information</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Library Name</label>
            <input type="text" className="form-control" value={settings.libraryName} onChange={(e) => setSettings({ ...settings, libraryName: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Tagline</label>
            <input type="text" className="form-control" value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Phone Number</label>
            <input type="tel" className="form-control" value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Email</label>
            <input type="email" className="form-control" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Address</label>
            <textarea className="form-control" rows="3" value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} />
          </div>
        </div>
      </div>

      {/* Operating Hours */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '20px' }}>Operating Hours</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Morning Shift Start</label>
            <input type="time" className="form-control" value={settings.morningShiftStart} onChange={(e) => setSettings({ ...settings, morningShiftStart: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Morning Shift End</label>
            <input type="time" className="form-control" value={settings.morningShiftEnd} onChange={(e) => setSettings({ ...settings, morningShiftEnd: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Evening Shift Start</label>
            <input type="time" className="form-control" value={settings.eveningShiftStart} onChange={(e) => setSettings({ ...settings, eveningShiftStart: e.target.value })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Evening Shift End</label>
            <input type="time" className="form-control" value={settings.eveningShiftEnd} onChange={(e) => setSettings({ ...settings, eveningShiftEnd: e.target.value })} />
          </div>
        </div>
      </div>

      {/* Pricing Configuration */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '20px' }}>Pricing Configuration (Monthly)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Morning Shift</label>
            <input type="number" className="form-control" value={settings.morningPrice} onChange={(e) => setSettings({ ...settings, morningPrice: parseInt(e.target.value) })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Evening Shift</label>
            <input type="number" className="form-control" value={settings.eveningPrice} onChange={(e) => setSettings({ ...settings, eveningPrice: parseInt(e.target.value) })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Full Day Shift</label>
            <input type="number" className="form-control" value={settings.fullDayPrice} onChange={(e) => setSettings({ ...settings, fullDayPrice: parseInt(e.target.value) })} />
          </div>
        </div>
      </div>

      {/* Discount Configuration */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '20px' }}>Discount Configuration</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>3 Months Discount (%)</label>
            <input type="number" className="form-control" value={settings.discount3M} onChange={(e) => setSettings({ ...settings, discount3M: parseInt(e.target.value) })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>6 Months Discount (%)</label>
            <input type="number" className="form-control" value={settings.discount6M} onChange={(e) => setSettings({ ...settings, discount6M: parseInt(e.target.value) })} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>1 Year Discount (%)</label>
            <input type="number" className="form-control" value={settings.discount1Y} onChange={(e) => setSettings({ ...settings, discount1Y: parseInt(e.target.value) })} />
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '20px' }}>Notification Settings</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-light)', borderRadius: '8px' }}>
            <input type="checkbox" id="whatsapp" checked={settings.whatsappEnabled} onChange={(e) => setSettings({ ...settings, whatsappEnabled: e.target.checked })} style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
            <label htmlFor="whatsapp" style={{ cursor: 'pointer', margin: 0 }}>WhatsApp Notifications</label>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-light)', borderRadius: '8px' }}>
            <input type="checkbox" id="email" checked={settings.emailEnabled} onChange={(e) => setSettings({ ...settings, emailEnabled: e.target.checked })} style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
            <label htmlFor="email" style={{ cursor: 'pointer', margin: 0 }}>Email Notifications</label>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-light)', borderRadius: '8px' }}>
            <input type="checkbox" id="sms" checked={settings.smsEnabled} onChange={(e) => setSettings({ ...settings, smsEnabled: e.target.checked })} style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
            <label htmlFor="sms" style={{ cursor: 'pointer', margin: 0 }}>SMS Notifications</label>
          </div>
        </div>
        <h4 style={{ marginTop: '20px', marginBottom: '12px', fontSize: '1rem' }}>Reminder Schedule</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-light)', borderRadius: '8px' }}>
            <input type="checkbox" id="r7" checked={settings.reminder7Days} onChange={(e) => setSettings({ ...settings, reminder7Days: e.target.checked })} style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
            <label htmlFor="r7" style={{ cursor: 'pointer', margin: 0 }}>7 days before expiry</label>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-light)', borderRadius: '8px' }}>
            <input type="checkbox" id="r3" checked={settings.reminder3Days} onChange={(e) => setSettings({ ...settings, reminder3Days: e.target.checked })} style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
            <label htmlFor="r3" style={{ cursor: 'pointer', margin: 0 }}>3 days before expiry</label>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-light)', borderRadius: '8px' }}>
            <input type="checkbox" id="rExpiry" checked={settings.reminderExpiry} onChange={(e) => setSettings({ ...settings, reminderExpiry: e.target.checked })} style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
            <label htmlFor="rExpiry" style={{ cursor: 'pointer', margin: 0 }}>On expiry day</label>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-light)', borderRadius: '8px' }}>
            <input type="checkbox" id="rAfter" checked={settings.reminderAfter} onChange={(e) => setSettings({ ...settings, reminderAfter: e.target.checked })} style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
            <label htmlFor="rAfter" style={{ cursor: 'pointer', margin: 0 }}>3 days after expiry</label>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <button className="btn primary" onClick={handleSaveSettings}>
        <i data-feather="save" style={{ width: 16, height: 16 }}></i>
        Save All Settings
      </button>
    </div>
  );
};
