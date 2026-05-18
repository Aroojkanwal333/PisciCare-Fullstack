import React, { useState } from 'react';
import './Reports.css';
import { FaFilePdf, FaFileExcel, FaChartBar, FaCalendarAlt, FaDownload } from 'react-icons/fa';

const Reports = () => {
  const [reportType, setReportType] = useState("weekly");
  const [selectedPond, setSelectedPond] = useState("all");

  const reportTemplates = [
    { id: 1, name: "Weekly Performance", type: "weekly", icon: "📊" },
    { id: 2, name: "Monthly Analysis", type: "monthly", icon: "📈" },
    { id: 3, name: "Water Quality Report", type: "water", icon: "💧" },
    { id: 5, name: "Feeding Analysis", type: "feeding", icon: "🍽️" },
    
  ];

  const generateReport = (type) => {
    alert(`Generating ${type} report... This would create a PDF/Excel file in a real application.`);
  };

  const exportReport = (format) => {
    alert(`Exporting report as ${format.toUpperCase()}...`);
  };

  return (
    <div className="reports-dashboard">
      <div className="reports-header dashboard-card">
        <h2><FaChartBar /> Performance Reports</h2>
        <p>Generate and analyze comprehensive farm performance reports</p>
        
        <div className="report-controls">
          <div className="control-group">
            <label>Report Period:</label>
            <select 
              className="dashboard-input"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              style={{width: '150px'}}
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
          
          <div className="control-group">
            <label>Select Pond:</label>
            <select 
              className="dashboard-input"
              value={selectedPond}
              onChange={(e) => setSelectedPond(e.target.value)}
              style={{width: '150px'}}
            >
              <option value="all">All Ponds</option>
              <option value="pond1">Main Pond</option>
              <option value="pond2">Breeding Pond</option>
              <option value="pond3">Nursery Pond</option>
              <option value="pond4">Z Pond</option>
            </select>
          </div>
          
          <div className="export-buttons">
            <button className="dashboard-btn" onClick={() => generateReport(reportType)}>
              <FaFilePdf /> Generate Report
            </button>
            <button className="dashboard-btn dashboard-btn-secondary" onClick={() => exportReport('excel')}>
              <FaFileExcel /> Export Excel
            </button>
          </div>
        </div>
      </div>

      {/* Report Templates */}
      <div className="templates-section dashboard-card">
        <h3>Quick Report Templates</h3>
        <div className="templates-grid">
          {reportTemplates.map(template => (
            <div key={template.id} className="template-card" onClick={() => generateReport(template.type)}>
              <div className="template-icon">{template.icon}</div>
              <h4>{template.name}</h4>
              <p>Click to generate</p>
              <button className="download-btn">
                <FaDownload /> Download
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Reports */}
      <div className="recent-reports dashboard-card">
        <h3>Recent Generated Reports</h3>
        <div className="reports-table">
          <table>
            <thead>
              <tr>
                <th>Report Name</th>
                <th>Type</th>
                <th>Date Generated</th>
                <th>Size</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>November Monthly Report</td>
                <td><span className="report-type monthly">Monthly</span></td>
                <td>2023-11-30</td>
                <td>2.4 MB</td>
                <td><button className="action-btn"><FaDownload /> Download</button></td>
              </tr>
              <tr>
                <td>Weekly Water Analysis</td>
                <td><span className="report-type weekly">Weekly</span></td>
                <td>2023-12-04</td>
                <td>1.2 MB</td>
                <td><button className="action-btn"><FaDownload /> Download</button></td>
              </tr>
              <tr>
                <td>Growth Performance Q3</td>
                <td><span className="report-type quarterly">Quarterly</span></td>
                <td>2023-09-30</td>
                <td>3.1 MB</td>
                <td><button className="action-btn"><FaDownload /> Download</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;