import React, { useState } from 'react';
import './DiseaseDetection.css';
import CameraScanner from '../../components/CameraScanner';
import { FaUpload, FaCamera, FaDiagnoses, FaDownload, FaTimes, FaFish, FaExclamationTriangle, FaThermometerHalf, FaTint, FaSkullCrossbones, FaPrescriptionBottleAlt } from 'react-icons/fa';

const DiseaseDetection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [analysisHistory, setAnalysisHistory] = useState([]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      processImageFile(file);
    }
  };

  const processImageFile = (file) => {
    setSelectedImage(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCameraCapture = (imageData) => {
    fetch(imageData)
      .then(res => res.blob())
      .then(blob => {
        const file = new File([blob], "camera-capture.jpg", { type: "image/jpeg" });
        processImageFile(file);
        setShowCamera(false);
      });
  };

  const analyzeImage = () => {
    if (!selectedImage) {
      alert("Please upload an image first!");
      return;
    }

    setIsAnalyzing(true);
    setPrediction(null);
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockPredictions = [
        {
          id: Date.now(),
          fishSpecies: "Silver Fish",
          disease: "Bacterial Gill Disease",
          confidence: 92,
          description: "Bacterial infection affecting gill tissues in Silver fish, causing respiratory distress.",
          symptoms: ["Gill discoloration", "Excess mucus production", "Rapid gill movement", "Gasping at surface", "Reduced appetite"],
          treatment: "1. Oxytetracycline bath (500mg/100L)\n2. Salt bath (3% for 5-10 minutes)\n3. Potassium permanganate treatment (2-4mg/L)",
          severity: "High",
          prevention: "Maintain optimal pH (6.8-7.5), temperature (25-28°C), avoid overcrowding, regular water testing",
          date: new Date().toLocaleString()
        },
        {
          id: Date.now() + 1,
          fishSpecies: "Rohu",
          disease: "White Spot Disease (Ich)",
          confidence: 88,
          description: "Parasitic infection caused by Ichthyophthirius multifiliis, appearing as white salt-like spots.",
          symptoms: ["White salt-like spots on body", "Flashing against objects", "Clamped fins", "Rapid breathing", "Cloudy eyes"],
          treatment: "1. Increase temperature to 30°C for 5 days\n2. Formalin bath (15-25mg/L)\n3. Malachite green treatment",
          severity: "Medium",
          prevention: "Quarantine new fish, maintain temperature 22-26°C, pH 7.0-8.0, reduce stress factors",
          date: new Date().toLocaleString()
        },
        {
          id: Date.now() + 2,
          fishSpecies: "Mahseer",
          disease: "Aeromonas Infection",
          confidence: 85,
          description: "Bacterial infection causing hemorrhagic septicemia with red sores and ulcers.",
          symptoms: ["Red sores on body", "Swollen abdomen", "Hemorrhages at fin base", "Skin ulcers", "Bulging eyes"],
          treatment: "1. Kanamycin injection (10mg/kg)\n2. Oxolinic acid in feed\n3. Immediate water quality improvement",
          severity: "Critical",
          prevention: "Regular water testing, maintain temperature 22-26°C, pH 7.0-8.0, balanced diet, avoid injuries",
          date: new Date().toLocaleString()
        },
        {
          id: Date.now() + 3,
          fishSpecies: "Sole",
          disease: "Vibriosis",
          confidence: 90,
          description: "Bacterial infection common in marine fish, caused by Vibrio species affecting skin and fins.",
          symptoms: ["Skin darkening", "Hemorrhagic fins", "Abdominal swelling", "Lethargy", "Loss of balance"],
          treatment: "1. Florfenicol bath\n2. Oxolinic acid in feed\n3. Maintain salinity 20-30ppt",
          severity: "High",
          prevention: "Maintain temperature 20-24°C, pH 7.2-8.2, proper salinity (25-30ppt), avoid temperature fluctuations",
          date: new Date().toLocaleString()
        }
      ];
      
      const randomPrediction = mockPredictions[Math.floor(Math.random() * mockPredictions.length)];
      setPrediction(randomPrediction);
      
      // Add to history
      setAnalysisHistory(prev => [randomPrediction, ...prev.slice(0, 4)]);
      setIsAnalyzing(false);
    }, 2000);
  };

  // Clean, organized species data
  const speciesData = [
    { 
      name: "Silver Fish", 
      commonDiseases: ["Bacterial Infections", "Columnaris", "Fin Rot"], 
      image: "🐟",
      color: "#3498db",
      optimalTemp: "25-28°C",
      waterpH: "6.8-7.5",
      commonTreatments: ["Oxytetracycline", "Salt Bath", "Potassium Permanganate"],
      susceptibility: "High",
      risk: "High bacterial infection risk"
    },
    { 
      name: "Rohu", 
      commonDiseases: ["White Spot (Ich)", "Dropsy", "Ranavirus"], 
      image: "🐠",
      color: "#2ecc71",
      optimalTemp: "22-26°C",
      waterpH: "7.0-8.0",
      commonTreatments: ["Formalin", "Potassium Permanganate", "Temperature Increase"],
      susceptibility: "Moderate",
      risk: "Parasite susceptibility"
    },
    { 
      name: "Mahseer", 
      commonDiseases: ["Aeromonas Infection", "Skin Ulcers", "Bacterial Infections"], 
      image: "🐡",
      color: "#e74c3c",
      optimalTemp: "22-26°C",
      waterpH: "7.0-8.0",
      commonTreatments: ["Kanamycin", "Oxolinic Acid", "Water Quality Management"],
      susceptibility: "High",
      risk: "Bacterial disease prone"
    },
    { 
      name: "Sole", 
      commonDiseases: ["Vibriosis", "Viral Infections", "External Parasites"], 
      image: "🎣",
      color: "#f39c12",
      optimalTemp: "20-24°C",
      waterpH: "7.2-8.2",
      commonTreatments: ["Florfenicol", "Oxolinic Acid", "Salinity Control"],
      susceptibility: "Critical",
      risk: "Water quality sensitive"
    }
  ];

  const downloadReport = () => {
    if (!prediction) return;
    
    const report = `
PISCI CARE - DISEASE DETECTION REPORT
=====================================

FISH SPECIES: ${prediction.fishSpecies}
DISEASE: ${prediction.disease}
CONFIDENCE: ${prediction.confidence}%
DATE: ${new Date().toLocaleString()}
SEVERITY: ${prediction.severity}

DESCRIPTION:
${prediction.description}

SYMPTOMS DETECTED:
${prediction.symptoms.map(s => `✓ ${s}`).join('\n')}

RECOMMENDED TREATMENT:
${prediction.treatment}

PREVENTION MEASURES:
${prediction.prevention}

SPECIES REQUIREMENTS:
• Temperature: ${speciesData.find(s => s.name === prediction.fishSpecies)?.optimalTemp || 'N/A'}
• pH Range: ${speciesData.find(s => s.name === prediction.fishSpecies)?.waterpH || 'N/A'}
• Risk Level: ${speciesData.find(s => s.name === prediction.fishSpecies)?.risk || 'N/A'}

=====================================
PisciCare AI Disease Detection System
Smart Aquaculture Management
    `;
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PisciCare-Report-${prediction.fishSpecies.replace(/\s+/g, '-')}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setPrediction(null);
  };

  return (
    <div className="disease-detection">
      {showCamera && (
        <CameraScanner 
          mode="camera"
          onScan={handleCameraCapture}
          onClose={() => setShowCamera(false)}
        />
      )}

      <div className="detection-header">
        <div className="header-content">
          <h1><FaDiagnoses /> AI Fish Disease Detection</h1>
          <p>Upload images of Silver Fish, Rohu, Mahseer, or Sole for instant AI-powered disease diagnosis and treatment recommendations.</p>
        </div>
      </div>

      <div className="main-container">
        {/* Left Column - Upload & Analysis */}
        <div className="left-column">
          <div className="upload-card">
            <div className="card-header">
              <FaUpload className="header-icon" />
              <h2>Upload Fish Image</h2>
            </div>
            
            <div className="upload-area">
              {imagePreview ? (
                <div className="image-container">
                  <img src={imagePreview} alt="Fish Preview" className="preview-image" />
                  <div className="image-actions">
                    <button className="action-btn remove-btn" onClick={clearAll}>
                      <FaTimes /> Remove
                    </button>
                  </div>
                </div>
              ) : (
                <div className="drop-zone">
                  <input
                    type="file"
                    id="file-upload"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                  <label htmlFor="file-upload" className="drop-label">
                    <div className="drop-content">
                      <FaUpload className="drop-icon" />
                      <h3>Drag & Drop or Click to Upload</h3>
                      <p>Supports JPG, PNG up to 5MB</p>
                      <div className="fish-types">
                        <span className="fish-badge silver">Silver Fish</span>
                        <span className="fish-badge rohu">Rohu</span>
                        <span className="fish-badge mahseer">Mahseer</span>
                        <span className="fish-badge sole">Sole</span>
                      </div>
                    </div>
                  </label>
                </div>
              )}
            </div>

            <div className="action-buttons">
              <button 
                className={`primary-btn ${!selectedImage ? 'disabled' : ''}`}
                onClick={analyzeImage}
                disabled={!selectedImage || isAnalyzing}
              >
                {isAnalyzing ? (
                  <>
                    <span className="spinner"></span>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <FaDiagnoses /> Analyze Disease
                  </>
                )}
              </button>
              
              <button 
                className="secondary-btn"
                onClick={() => setShowCamera(true)}
              >
                <FaCamera /> Use Camera
              </button>
            </div>

            <div className="demo-note">
              <FaExclamationTriangle /> <strong>Note:</strong> This is a demo simulation. Real AI model integration would require trained datasets.
            </div>
          </div>

          {/* Results Section */}
          <div className="results-card">
            <div className="card-header">
              <FaDiagnoses className="header-icon" />
              <h2>AI Analysis Results</h2>
            </div>
            
            {prediction ? (
              <div className="results-content">
                <div className="disease-header">
                  <div className="disease-title">
                    <h3>{prediction.disease}</h3>
                    <span className="species-label" style={{
                      backgroundColor: speciesData.find(s => s.name === prediction.fishSpecies)?.color || '#3498db'
                    }}>
                      {prediction.fishSpecies}
                    </span>
                  </div>
                  <div className={`confidence-indicator ${prediction.confidence > 85 ? 'high' : prediction.confidence > 75 ? 'medium' : 'low'}`}>
                    <div className="confidence-bar" style={{width: `${prediction.confidence}%`}}></div>
                    <span className="confidence-text">{prediction.confidence}% Confidence</span>
                  </div>
                </div>

                <div className="severity-indicator">
                  <span className="severity-label">Severity:</span>
                  <span className={`severity-badge severity-${prediction.severity.toLowerCase()}`}>
                    {prediction.severity}
                  </span>
                </div>

                <div className="results-grid">
                  <div className="info-box">
                    <h4><FaExclamationTriangle /> Description</h4>
                    <p>{prediction.description}</p>
                  </div>
                  
                  <div className="info-box">
                    <h4><FaSkullCrossbones /> Symptoms</h4>
                    <ul className="symptoms-list">
                      {prediction.symptoms.map((symptom, index) => (
                        <li key={index} className="symptom-item">
                          <span className="symptom-bullet"></span>
                          {symptom}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="info-box">
                    <h4><FaPrescriptionBottleAlt /> Treatment</h4>
                    <div className="treatment-steps">
                      {prediction.treatment.split('\n').map((step, index) => (
                        <div key={index} className="treatment-step">
                          <span className="step-number">{index + 1}</span>
                          <span className="step-text">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="info-box">
                    <h4>🛡️ Prevention</h4>
                    <p>{prediction.prevention}</p>
                  </div>
                </div>

                <div className="report-actions">
                  <button className="primary-btn" onClick={downloadReport}>
                    <FaDownload /> Download Report
                  </button>
                  <button className="secondary-btn" onClick={clearAll}>
                    Analyze Another Fish
                  </button>
                </div>
              </div>
            ) : (
              <div className="empty-results">
                <div className="empty-icon">
                  <FaFish />
                </div>
                <h3>No Analysis Yet</h3>
                <p>Upload a fish image and click "Analyze Disease" to get started.</p>
                <p className="sub-text">We support Silver Fish, Rohu, Mahseer, and Sole species.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Species Guide */}
        <div className="right-column">
          <div className="species-guide-card">
            <div className="card-header">
              <FaFish className="header-icon" />
              <h2>Fish Species Guide</h2>
            </div>
            
            <div className="guide-intro">
              <p>Essential information about your fish species, optimal conditions, and common health issues.</p>
            </div>

            <div className="species-cards-container">
              {speciesData.map((species, index) => (
                <div 
                  key={species.name} 
                  className="species-guide-card-item"
                  style={{ '--species-color': species.color }}
                >
                  <div className="species-header">
                    <div className="species-icon-wrapper">
                      <span className="species-emoji">{species.image}</span>
                    </div>
                    <div className="species-title">
                      <h3>{species.name}</h3>
                      <span className={`risk-badge risk-${species.susceptibility.toLowerCase()}`}>
                        {species.susceptibility} Risk
                      </span>
                    </div>
                  </div>

                  <div className="species-conditions">
                    <div className="condition-item">
                      <FaThermometerHalf className="condition-icon" />
                      <div className="condition-details">
                        <span className="condition-label">Temperature</span>
                        <span className="condition-value">{species.optimalTemp}</span>
                      </div>
                    </div>
                    
                    <div className="condition-item">
                      <FaTint className="condition-icon" />
                      <div className="condition-details">
                        <span className="condition-label">pH Range</span>
                        <span className="condition-value">{species.waterpH}</span>
                      </div>
                    </div>
                    
                    <div className="condition-item">
                      <FaSkullCrossbones className="condition-icon" />
                      <div className="condition-details">
                        <span className="condition-label">Risk Level</span>
                        <span className="condition-value">{species.risk}</span>
                      </div>
                    </div>
                  </div>

                  <div className="diseases-section">
                    <h4>Common Diseases</h4>
                    <div className="diseases-tags">
                      {species.commonDiseases.map((disease, idx) => (
                        <span key={idx} className="disease-tag">
                          {disease}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="treatments-section">
                    <h4>Recommended Treatments</h4>
                    <div className="treatments-list">
                      {species.commonTreatments.map((treatment, idx) => (
                        <div key={idx} className="treatment-item">
                          <span className="treatment-dot"></span>
                          {treatment}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="guide-footer">
              <p><strong>Tip:</strong> Maintain optimal water conditions to prevent most common fish diseases.</p>
            </div>
          </div>

          {/* History Section */}
          {analysisHistory.length > 0 && (
            <div className="history-card">
              <div className="card-header">
                <h2>Recent Analysis</h2>
              </div>
              
              <div className="history-list">
                {analysisHistory.map((item, index) => (
                  <div key={item.id} className="history-item">
                    <div className="history-header">
                      <div className="history-disease">
                        <h4>{item.disease}</h4>
                        <span className="history-species">{item.fishSpecies}</span>
                      </div>
                      <div className={`history-confidence ${item.confidence > 85 ? 'high' : 'medium'}`}>
                        {item.confidence}%
                      </div>
                    </div>
                    <p className="history-description">{item.description.substring(0, 60)}...</p>
                    <div className="history-footer">
                      <span className={`history-severity severity-${item.severity.toLowerCase()}`}>
                        {item.severity}
                      </span>
                      <span className="history-time">{item.date.split(',')[0]}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiseaseDetection;