import React, { useState } from 'react';
import './FeedAuth.css';
import CameraScanner from '../../components/CameraScanner';
import { FaQrcode, FaBarcode, FaCheckCircle, FaTimesCircle, FaCamera, FaPrint, FaHistory } from 'react-icons/fa';

const FeedAuth = () => {
  const [scanMode, setScanMode] = useState("qr");
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [manualCode, setManualCode] = useState("");
  const [showScanner, setShowScanner] = useState(false);
  const [scanHistory, setScanHistory] = useState([]);

  const recentScans = [
    { id: 1, name: "Premium Fish Meal", batch: "PM-2023-001", status: "authentic", date: "2023-12-01" },
    { id: 2, name: "Aqua Grow Pellets", batch: "AG-2023-045", status: "warning", date: "2023-12-02" },
    { id: 3, name: "Vitamin Enriched Feed", batch: "VE-2023-023", status: "authentic", date: "2023-12-03" },
    { id: 4, name: "Special Shrimp Feed", batch: "SS-2023-012", status: "counterfeit", date: "2023-12-04" }
  ];

  const handleCameraScan = (result) => {
    // Process camera scan result
    const mockResult = {
      productName: "AquaPro Fish Feed",
      manufacturer: "AquaFeeds Inc.",
      batchNumber: result?.data || "QR-" + Math.floor(Math.random() * 1000),
      productionDate: "2023-10-15",
      expiryDate: "2024-10-15",
      ingredients: ["Fish Meal", "Soybean Meal", "Wheat Flour", "Vitamins A, D, E", "Minerals"],
      nutritionalValue: "Crude Protein: 45%, Fat: 12%, Fiber: 3%",
      isAuthentic: Math.random() > 0.3,
      verification: Math.random() > 0.3 ? "Verified Original Product" : "Potential Counterfeit Detected",
      recommendations: Math.random() > 0.3 ? "Safe to use" : "Do not use. Contact supplier.",
      scanDate: new Date().toLocaleString(),
      scanMethod: "Camera Scan"
    };
    
    setScanResult(mockResult);
    setShowScanner(false);
    
    // Add to history
    setScanHistory(prev => [mockResult, ...prev.slice(0, 4)]);
  };

  const handleManualScan = () => {
    if (manualCode.trim() === "") {
      alert("Please enter a code to scan");
      return;
    }

    setIsScanning(true);
    
    setTimeout(() => {
      const isAuthentic = Math.random() > 0.3;
      const mockResult = {
        productName: "AquaPro Fish Feed",
        manufacturer: "AquaFeeds Inc.",
        batchNumber: manualCode,
        productionDate: "2023-10-15",
        expiryDate: "2024-10-15",
        ingredients: ["Fish Meal", "Soybean Meal", "Wheat Flour", "Vitamins A, D, E", "Minerals"],
        nutritionalValue: "Crude Protein: 45%, Fat: 12%, Fiber: 3%",
        isAuthentic: isAuthentic,
        verification: isAuthentic ? "Verified Original Product" : "Potential Counterfeit Detected",
        recommendations: isAuthentic ? "Safe to use" : "Do not use. Contact supplier.",
        scanDate: new Date().toLocaleString(),
        scanMethod: "Manual Entry"
      };
      
      setScanResult(mockResult);
      setIsScanning(false);
      
      // Add to history
      setScanHistory(prev => [mockResult, ...prev.slice(0, 4)]);
    }, 1500);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "authentic": return <FaCheckCircle className="status-icon authentic" />;
      case "warning": return <FaCheckCircle className="status-icon warning" />;
      case "counterfeit": return <FaTimesCircle className="status-icon counterfeit" />;
      default: return null;
    }
  };

  const printCertificate = () => {
    if (!scanResult) return;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>PisciCare Feed Authentication Certificate</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            .certificate { border: 3px solid #000; padding: 30px; max-width: 800px; margin: 0 auto; }
            .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px; }
            .logo { font-size: 24px; font-weight: bold; }
            .title { font-size: 28px; margin: 10px 0; }
            .result { background: ${scanResult.isAuthentic ? '#d4edda' : '#f8d7da'}; padding: 15px; border-radius: 5px; margin: 20px 0; }
            .details { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 40px; color: #666; }
            @media print { body { margin: 0; } }
          </style>
        </head>
        <body>
          <div class="certificate">
            <div class="header">
              <div class="logo">PISCI CARE</div>
              <div class="title">FEED AUTHENTICATION CERTIFICATE</div>
              <div>Date: ${new Date().toLocaleDateString()}</div>
            </div>
            
            <div class="result">
              <h2>${scanResult.isAuthentic ? '✅ AUTHENTIC PRODUCT' : '❌ COUNTERFEIT DETECTED'}</h2>
              <p>${scanResult.verification}</p>
            </div>
            
            <div class="details">
              <div><strong>Product:</strong> ${scanResult.productName}</div>
              <div><strong>Manufacturer:</strong> ${scanResult.manufacturer}</div>
              <div><strong>Batch Number:</strong> ${scanResult.batchNumber}</div>
              <div><strong>Production Date:</strong> ${scanResult.productionDate}</div>
              <div><strong>Expiry Date:</strong> ${scanResult.expiryDate}</div>
              <div><strong>Scan Date:</strong> ${scanResult.scanDate}</div>
            </div>
            
            <div>
              <h3>Ingredients:</h3>
              <p>${scanResult.ingredients.join(', ')}</p>
            </div>
            
            <div>
              <h3>Nutritional Value:</h3>
              <p>${scanResult.nutritionalValue}</p>
            </div>
            
            <div class="footer">
              <p>This certificate is generated by PisciCare Smart Aquaculture System</p>
              <p>Certificate ID: PC-FA-${Date.now()}</p>
            </div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="feed-auth">
      {showScanner && (
        <CameraScanner 
          mode={scanMode}
          onScan={handleCameraScan}
          onClose={() => setShowScanner(false)}
        />
      )}

      <div className="auth-header dashboard-card">
        <h2><FaQrcode /> Feed Authentication</h2>
        <p>Scan QR/Barcode to verify fish feed authenticity</p>
      </div>

      <div className="auth-content">
        {/* Scanner Section */}
        <div className="scanner-section dashboard-card">
          <div className="scanner-mode">
            <button 
              className={`mode-btn ${scanMode === "qr" ? "active" : ""}`}
              onClick={() => setScanMode("qr")}
            >
              <FaQrcode /> QR Code Scanner
            </button>
            <button 
              className={`mode-btn ${scanMode === "barcode" ? "active" : ""}`}
              onClick={() => setScanMode("barcode")}
            >
              <FaBarcode /> Barcode Scanner
            </button>
          </div>

          <div className="scanner-preview">
            <div className="scanner-placeholder">
              <div className="scanner-icon">
                {scanMode === "qr" ? <FaQrcode /> : <FaBarcode />}
              </div>
              <p className="scanner-instruction">
                {scanMode === "qr" 
                  ? "Position QR code within camera view" 
                  : "Align barcode parallel to red line"}
              </p>
              <button 
                className="camera-scan-btn"
                onClick={() => setShowScanner(true)}
              >
                <FaCamera /> Open Camera Scanner
              </button>
            </div>
          </div>

          <div className="manual-input">
            <h4>Or Enter Code Manually</h4>
            <div className="input-group">
              <input
                type="text"
                className="dashboard-input"
                placeholder="Enter QR/Barcode number"
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value)}
              />
              <button 
                className="dashboard-btn"
                onClick={handleManualScan}
                disabled={isScanning}
              >
                {isScanning ? (
                  <>
                    <span className="spinner"></span>
                    Verifying...
                  </>
                ) : (
                  "Verify Code"
                )}
              </button>
            </div>
            <p className="input-hint">
              Enter 12-13 digit barcode or QR code alphanumeric value
            </p>
          </div>
        </div>

        {/* Results Section */}
        <div className="results-section dashboard-card">
          <h3>Verification Results</h3>
          
          {scanResult ? (
            <div className={`verification-result ${scanResult.isAuthentic ? "authentic" : "counterfeit"}`}>
              <div className="result-header">
                <h4>{scanResult.productName}</h4>
                <div className="result-status">
                  {scanResult.isAuthentic ? (
                    <span className="status-badge authentic">✅ AUTHENTIC</span>
                  ) : (
                    <span className="status-badge counterfeit">❌ COUNTERFEIT</span>
                  )}
                </div>
              </div>
              
              <div className="scan-info">
                <span className="scan-method">{scanResult.scanMethod}</span>
                <span className="scan-date">{scanResult.scanDate}</span>
              </div>
              
              <div className="product-details">
                <div className="detail-row">
                  <span className="detail-label">Manufacturer:</span>
                  <span className="detail-value">{scanResult.manufacturer}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Batch Number:</span>
                  <span className="detail-value code">{scanResult.batchNumber}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Production Date:</span>
                  <span className="detail-value">{scanResult.productionDate}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Expiry Date:</span>
                  <span className="detail-value">{scanResult.expiryDate}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Ingredients:</span>
                  <span className="detail-value">{scanResult.ingredients.join(", ")}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Nutritional Value:</span>
                  <span className="detail-value">{scanResult.nutritionalValue}</span>
                </div>
              </div>
              
              <div className="verification-message">
                <h5>Verification Status:</h5>
                <p>{scanResult.verification}</p>
              </div>
              
              <div className="recommendation">
                <h5>Recommendation:</h5>
                <p>{scanResult.recommendations}</p>
              </div>
              
              <div className="action-buttons">
                <button className="dashboard-btn" onClick={printCertificate}>
                  <FaPrint /> Print Certificate
                </button>
                <button 
                  className="dashboard-btn dashboard-btn-secondary"
                  onClick={() => setScanResult(null)}
                >
                  Scan Another
                </button>
              </div>
            </div>
          ) : (
            <div className="no-scan">
              <div className="no-scan-icon">
                {scanMode === "qr" ? <FaQrcode /> : <FaBarcode />}
              </div>
              <p>Scan a QR code or enter a barcode to verify feed authenticity</p>
              <p className="hint">Our system verifies against manufacturer database for authenticity</p>
            </div>
          )}
        </div>

        {/* Recent Scans */}
        <div className="recent-scans dashboard-card">
          <div className="scans-header">
            <h3><FaHistory /> Recent Scans</h3>
            <span className="scans-count">{recentScans.length + scanHistory.length} total</span>
          </div>
          
          <div className="scans-table">
            <table>
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Batch No.</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Method</th>
                </tr>
              </thead>
              <tbody>
                {[...scanHistory, ...recentScans].slice(0, 5).map((scan, index) => (
                  <tr key={index} className={scan.isAuthentic === false ? 'counterfeit-row' : ''}>
                    <td>{scan.productName || scan.name}</td>
                    <td>{scan.batchNumber || scan.batch}</td>
                    <td>
                      <div className="status-cell">
                        {scan.isAuthentic === false ? (
                          <FaTimesCircle className="status-icon counterfeit" />
                        ) : (
                          <FaCheckCircle className={`status-icon ${scan.status || 'authentic'}`} />
                        )}
                        <span className={`status-text ${scan.status || (scan.isAuthentic ? 'authentic' : 'counterfeit')}`}>
                          {scan.status ? scan.status.charAt(0).toUpperCase() + scan.status.slice(1) : 
                           scan.isAuthentic ? 'Authentic' : 'Counterfeit'}
                        </span>
                      </div>
                    </td>
                    <td>{scan.scanDate || scan.date}</td>
                    <td>{scan.scanMethod || 'Database'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedAuth;