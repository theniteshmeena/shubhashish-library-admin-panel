import {useRef, useEffect} from 'react';
import { libraryData } from '../../data/libraryData';
import { Chart } from 'chart.js/auto';


export const ReportsView = () => {
  const stats = libraryData.dashboardStats;
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
      const ctx = chartRef.current.getContext('2d');
      chartInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: libraryData.chartData.monthlyTrend.labels,
          datasets: [{
            label: 'Monthly Revenue',
            data: libraryData.chartData.monthlyTrend.data,
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            fill: true,
            tension: 0.4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: { beginAtZero: true }
          }
        }
      });
    }

    return () => {
      if (chartInstance.current) chartInstance.current.destroy();
    };
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: '24px', fontSize: '2rem' }}>Reports &amp; Analytics</h2>

      {/* Financial Summary */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '20px' }}>Financial Summary</h3>
        <div className="grid grid-4">
          <div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Total Revenue</p>
            <h3 style={{ color: 'var(--success-color)' }}>₹{stats.totalEarnings.toLocaleString()}</h3>
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Today's Collection</p>
            <h3>₹{stats.todayCollection.toLocaleString()}</h3>
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Outstanding</p>
            <h3 style={{ color: 'var(--danger-color)' }}>₹{stats.unpaidAmount.toLocaleString()}</h3>
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Monthly Target</p>
            <h3>₹{stats.monthlyTarget.toLocaleString()}</h3>
          </div>
        </div>
      </div>

      {/* Student Analytics */}
      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '24px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Revenue Trend</h3>
          <div className="chart-container">
            <canvas ref={chartRef}></canvas>
          </div>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Student Analytics</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Morning Shift</span>
                <strong>{stats.morningShiftStudents}</strong>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'var(--bg-light)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${(stats.morningShiftStudents / stats.totalStudents) * 100}%`, height: '100%', background: '#3b82f6' }}></div>
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Evening Shift</span>
                <strong>{stats.eveningShiftStudents}</strong>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'var(--bg-light)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${(stats.eveningShiftStudents / stats.totalStudents) * 100}%`, height: '100%', background: '#f59e0b' }}></div>
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Full Day Shift</span>
                <strong>{stats.fullDayShiftStudents}</strong>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'var(--bg-light)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${(stats.fullDayShiftStudents / stats.totalStudents) * 100}%`, height: '100%', background: '#8b5cf6' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Seat Utilization */}
      <div className="card">
        <h3 style={{ marginBottom: '20px' }}>Seat Utilization Report</h3>
        <div className="grid grid-4">
          <div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Total Seats</p>
            <h3>{stats.totalSeats}</h3>
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Occupied</p>
            <h3 style={{ color: 'var(--primary-color)' }}>{stats.occupiedSeats}</h3>
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Available</p>
            <h3 style={{ color: 'var(--success-color)' }}>{stats.availableSeats}</h3>
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Utilization</p>
            <h3>{stats.seatUtilization.toFixed(1)}%</h3>
          </div>
        </div>
        <div style={{ marginTop: '20px' }}>
          <button className="btn primary" style={{ marginRight: '12px' }} onClick={() => alert('PDF export functionality - Would generate a comprehensive PDF report')}>
            <i data-feather="download" style={{ width: 16, height: 16 }}></i>
            Export PDF
          </button>
          <button className="btn outline" onClick={() => {
            const csvContent = [
              ['Metric', 'Value'].join(','),
              ['Total Seats', stats.totalSeats].join(','),
              ['Occupied Seats', stats.occupiedSeats].join(','),
              ['Available Seats', stats.availableSeats].join(','),
              ['Utilization %', stats.seatUtilization.toFixed(1)].join(','),
              ['Total Students', stats.totalStudents].join(','),
              ['Active Students', stats.activeStudents].join(','),
              ['Total Revenue', stats.totalEarnings].join(',')
            ].join('\n');
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `library_report_${new Date().toISOString().split('T')[0]}.csv`;
            a.click();
          }}>
            <i data-feather="file-text" style={{ width: 16, height: 16 }}></i>
            Export Excel
          </button>
        </div>
      </div>
    </div>
  );
};
