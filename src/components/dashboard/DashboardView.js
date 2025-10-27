import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import { useCountUp } from '../../hooks/useCountUp';
import { libraryData } from '../../data/libraryData';

export const DashboardView = () => {
  const stats = libraryData.dashboardStats;
  
  const totalStudents = useCountUp(stats.totalStudents, 1000, 100);
  const occupiedSeats = useCountUp(stats.occupiedSeats, 1000, 200);
  const todayCollection = useCountUp(stats.todayCollection, 1000, 300);
  const monthlyEarnings = useCountUp(stats.monthlyEarnings, 1000, 400);
  
  const revenueChartRef = useRef(null);
  const distributionChartRef = useRef(null);
  const revenueChartInstance = useRef(null);
  const distributionChartInstance = useRef(null);
  
  const svgs = {
    dashboard : {
         admission : <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-user-plus"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>,
        expiry : <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-alert-circle"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>,
        renewal : <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-refresh-cw"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>,
        payment : <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-indian-rupee"><line x1="8.25" y1="4.5" x2="18" y2="4.5"/><line x1="6" y1="8.25" x2="18" y2="8.25"/><path d="M16.022,20.25l-8.1-6.75H9c2.536,0,5.25-1.959,5.25-4.875S11.536,3.75,9,3.75H6v1.5h3c1.573,0,3.75,1.173,3.75,3.375S10.573,12,9,12H6v1.851L13.678,20.25H16.022z"/></svg>
    }
  }

  useEffect(() => {
    // Revenue Chart
    if (revenueChartRef.current) {
      if (revenueChartInstance.current) {
        revenueChartInstance.current.destroy();
      }
      
      const ctx = revenueChartRef.current.getContext('2d');
      revenueChartInstance.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: libraryData.chartData.weeklyRevenue.labels,
          datasets: [{
            label: 'Daily Revenue',
            data: libraryData.chartData.weeklyRevenue.data,
            backgroundColor: '#3b82f6',
            borderRadius: 8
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

    // Distribution Chart
    if (distributionChartRef.current) {
      if (distributionChartInstance.current) {
        distributionChartInstance.current.destroy();
      }
      
      const ctx = distributionChartRef.current.getContext('2d');
      distributionChartInstance.current = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: libraryData.chartData.studentDistribution.labels,
          datasets: [{
            data: libraryData.chartData.studentDistribution.data,
            backgroundColor: libraryData.chartData.studentDistribution.colors
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom' }
          }
        }
      });
    }

    return () => {
      if (revenueChartInstance.current) revenueChartInstance.current.destroy();
      if (distributionChartInstance.current) distributionChartInstance.current.destroy();
    };
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: '24px', fontSize: '2rem' }}>Dashboard Overview</h2>
      
      {/* Top Stats */}
      <div className="grid grid-4" style={{ marginBottom: '32px' }}>
        <div className="card stat-card">
          <p>Total Students</p>
          <h3>{totalStudents}</h3>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            <span className="badge success" style={{ marginRight: '8px' }}>
              Active: {stats.activeStudents}
            </span>
            <span className="badge alert">Expired: {stats.expiredSubscriptions}</span>
          </div>
        </div>
        
        <div className="card stat-card">
          <p>Seat Occupancy</p>
          <h3>{occupiedSeats}/{stats.totalSeats}</h3>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Available: {stats.availableSeats} seats
          </div>
        </div>
        
        <div className="card stat-card">
          <p>Today's Collection</p>
          <h3>₹{todayCollection.toLocaleString()}</h3>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            UPI: ₹{stats.todayUPI} • Cash: ₹{stats.todayCash}
          </div>
        </div>
        
        <div className="card stat-card">
          <p>Monthly Earnings</p>
          <h3>₹{monthlyEarnings.toLocaleString()}</h3>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Target: ₹{stats.monthlyTarget.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '32px' }}>
        <div className="card">
          <h4 style={{ marginBottom: '16px' }}>Weekly Revenue Trend</h4>
          <div className="chart-container">
            <canvas ref={revenueChartRef}></canvas>
          </div>
        </div>
        
        <div className="card">
          <h4 style={{ marginBottom: '16px' }}>Student Distribution</h4>
          <div className="chart-container">
            <canvas ref={distributionChartRef}></canvas>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="card">
        <h4 style={{ marginBottom: '16px' }}>Recent Activities</h4>
        <div className="activity-feed">
          {libraryData.recentActivities.map((activity, idx) => (
            <div key={idx} className="activity-item">
              <div className={`activity-icon ${activity.color}`}>
                {svgs.dashboard[activity.color]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500 }}>{activity.message}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {activity.timestamp}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
