import React, { useState } from 'react';
import './Reports.css';
import { 
  FaFilePdf, FaFileExcel, FaChartBar, 
  FaDownload, FaSpinner
} from 'react-icons/fa';

const Reports = () => {
  const [selectedPond, setSelectedPond] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Get farmer ID from localStorage (set during login)
  const farmerId = localStorage.getItem('farmerId') || 'FARM001';

  const reportTemplates = [
    { id: 1, name: 'Weekly Performance', type: 'weekly', icon: '📊', desc: 'Last 7 days overview' },
    { id: 2, name: 'Water Quality Report', type: 'water', icon: '💧', desc: 'pH, temp, turbidity analysis' },
    { id: 3, name: 'Alerts Summary', type: 'alerts', icon: '🚨', desc: 'Threshold violations' },
    { id: 4, name: 'Feeding Analysis', type: 'feeding', icon: '🍽️', desc: 'Feed schedule & amounts' },
  ];

  const generateReport = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const url = `http://localhost:3002/api/report/generate?farmerId=${farmerId}&pondId=${selectedPond}`;
      
      const response = await fetch(url);

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to generate report');
      }

      // Download the PDF
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = `PisciCare-Report-${new Date().toLocaleDateString('en-PK').replace(/\//g, '-')}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(downloadUrl);

      setSuccess('✅ Report downloaded successfully!');
      setTimeout(() => setSuccess(''), 4000);

    } catch (err) {
      setError(`❌ ${err.message}. Make sure backend is running on port 3002.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reports-dashboard">
      <div className="reports-header dashboard-card">
        <h2><FaChartBar /> Performance Reports</h2>
        <p>Generate comprehensive farm performance reports for the last 7 days</p>

        {/* Error / Success messages */}
        {error && (
          <div style={{
            background: '#fee2e2', border: '1px solid #ef4444',
            color: '#dc2626', padding: '10px 16px', borderRadius: '8px',
            marginTop: '12px', fontSize: '13px'
          }}>
            {error}
          </div>
        )}
        {success && (
          <div style={{
            background: '#dcfce7', border: '1px solid #22c55e',
            color: '#16a34a', padding: '10px 16px', borderRadius: '8px',
            marginTop: '12px', fontSize: '13px'
          }}>
            {success}
          </div>
        )}

        <div className="report-controls">
          <div className="control-group">
            <label>Select Pond:</label>
            <select
              className="dashboard-input"
              value={selectedPond}
              onChange={(e) => setSelectedPond(e.target.value)}
              style={{ width: '160px' }}
            >
              <option value="all">All Ponds</option>
              <option value="POND001A">North Pond</option>
              <option value="POND001B">South Pond</option>
              <option value="POND001C">East Pond</option>
            </select>
          </div>

          <div className="control-group">
            <label>Report Period:</label>
            <select
              className="dashboard-input"
              style={{ width: '160px' }}
              disabled
            >
              <option>Last 7 Days</option>
            </select>
          </div>

          <div className="export-buttons">
            <button
              className="dashboard-btn"
              onClick={generateReport}
              disabled={loading}
              style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              {loading ? (
                <><FaSpinner className="spinning" /> Generating...</>
              ) : (
                <><FaFilePdf /> Generate PDF Report</>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Report Templates */}
      <div className="templates-section dashboard-card">
        <h3>Report Includes</h3>
        <div className="templates-grid">
          {reportTemplates.map(template => (
            <div key={template.id} className="template-card">
              <div className="template-icon">{template.icon}</div>
              <h4>{template.name}</h4>
              <p>{template.desc}</p>
              <button className="download-btn" onClick={generateReport} disabled={loading}>
                <FaDownload /> Download
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* What the report contains */}
      <div className="recent-reports dashboard-card">
        <h3>📋 What Your Report Contains</h3>
        <div className="reports-table">
          <table>
            <thead>
              <tr>
                <th>Section</th>
                <th>Details</th>
                <th>Data Source</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>👤 Farmer Information</td>
                <td>Name, email, phone, farmer ID</td>
                <td>farmers collection</td>
              </tr>
              <tr>
                <td>💧 Water Quality Summary</td>
                <td>Avg/Min/Max pH, Temperature, Water Level, Turbidity</td>
                <td>sensor_data collection</td>
              </tr>
              <tr>
                <td>🐟 Pond Performance</td>
                <td>All ponds comparison, fish species, volumes</td>
                <td>ponds collection</td>
              </tr>
              <tr>
                <td>🍽️ Feeding Schedule</td>
                <td>Feed type, amount, timing, automation status</td>
                <td>ponds collection</td>
              </tr>
              <tr>
                <td>🚨 Alerts & Violations</td>
                <td>Critical/medium alerts, parameters exceeded</td>
                <td>alerts collection</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;