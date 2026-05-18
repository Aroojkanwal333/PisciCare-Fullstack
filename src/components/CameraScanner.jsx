import React, { useRef, useState, useEffect } from 'react';
import './CameraScanner.css';
import { FaCamera, FaQrcode, FaTimes, FaCheck, FaRedo } from 'react-icons/fa';

const CameraScanner = ({ mode = 'camera', onScan, onClose }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [stream, setStream] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [error, setError] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [flash, setFlash] = useState(false);

  // Available cameras
  const [cameras, setCameras] = useState([]);
  const [selectedCamera, setSelectedCamera] = useState('');

  // Start camera
  const startCamera = async (deviceId = '') => {
    try {
      const constraints = {
        video: {
          deviceId: deviceId ? { exact: deviceId } : undefined,
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: mode === 'qr' ? 'environment' : 'user'
        },
        audio: false
      };

      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        const playPromise = videoRef.current.play()
      
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            // Ignore "interrupted" errors - they're expected
            if (error.name !== 'AbortError' && error.name !== 'NotAllowedError') {
              console.warn('Video play error:', error);
            }
          });
        }
      }
      
      setStream(mediaStream);
      setIsCameraOn(true);
      setError('');
      
      // Get available cameras
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices.filter(device => device.kind === 'videoinput');
      setCameras(videoDevices);
      
      if (videoDevices.length > 0 && !deviceId) {
        setSelectedCamera(videoDevices[0].deviceId);
      }
      
    } catch (err) {
      console.error('Camera error:', err);
      setError('Failed to access camera. Please check permissions.');
      setIsCameraOn(false);
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraOn(false);
  };

  // Capture image
  const captureImage = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    // Set canvas dimensions to video dimensions
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Get image data
    const imageData = canvas.toDataURL('image/jpeg');
    
    // Flash effect
    setFlash(true);
    setTimeout(() => setFlash(false), 200);

    // Return captured image
    if (onScan) {
      onScan(imageData);
    }
    
    setScanResult('Image captured successfully!');
    setIsScanning(false);
  };

  // Simulate QR/Barcode scanning
  const startScanning = () => {
    if (!isCameraOn) return;
    
    setIsScanning(true);
    setScanResult(null);

    // Simulate scanning process
    setTimeout(() => {
      if (mode === 'qr') {
        // Simulate QR code detection
        const mockQRData = {
          type: 'QR_CODE',
          data: 'FEED-001-2023-10-15-AQUA',
          format: 'Premium Fish Feed',
          valid: true
        };
        setScanResult(mockQRData);
        if (onScan) onScan(mockQRData);
      } else {
        // Simulate barcode detection
        const mockBarcodeData = {
          type: 'BARCODE',
          data: '8901234567890',
          format: 'EAN-13',
          valid: true
        };
        setScanResult(mockBarcodeData);
        if (onScan) onScan(mockBarcodeData);
      }
      setIsScanning(false);
    }, 2000);
  };

  // Switch camera
  const switchCamera = async () => {
    if (!cameras.length) return;
    
    const currentIndex = cameras.findIndex(cam => cam.deviceId === selectedCamera);
    const nextIndex = (currentIndex + 1) % cameras.length;
    const nextCamera = cameras[nextIndex];
    
    stopCamera();
    await startCamera(nextCamera.deviceId);
    setSelectedCamera(nextCamera.deviceId);
  };

  // Initialize camera on mount
  useEffect(() => {
    if (mode !== 'none') {
      startCamera();
    }

    return () => {
      stopCamera();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  // Zoom controls
  const handleZoomIn = () => {
    if (zoom < 3) setZoom(prev => prev + 0.5);
  };

  const handleZoomOut = () => {
    if (zoom > 1) setZoom(prev => prev - 0.5);
  };

  return (
    <div className="camera-scanner-modal">
      <div className="scanner-container">
        {/* Header */}
        <div className="scanner-header">
          <h3>
            {mode === 'qr' ? <FaQrcode /> : <FaCamera />}
            {mode === 'qr' ? 'QR Code Scanner' : 
             mode === 'barcode' ? 'Barcode Scanner' : 'Camera'}
          </h3>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        {/* Camera Preview */}
        <div className="camera-preview">
          {error ? (
            <div className="camera-error">
              <p>{error}</p>
              <button className="retry-btn" onClick={() => startCamera()}>
                <FaRedo /> Retry
              </button>
            </div>
          ) : (
            <>
              <div 
                className={`video-container ${flash ? 'flash' : ''}`}
                style={{ transform: `scale(${zoom})` }}
              >
                <video
                  ref={videoRef}
                  className="camera-video"
                  autoPlay
                  playsInline
                  muted
                />
                {/* Scanning overlay */}
                {mode !== 'camera' && (
                  <div className="scan-overlay">
                    <div className="scan-frame">
                      <div className="scan-line"></div>
                    </div>
                  </div>
                )}
              </div>
              
              <canvas ref={canvasRef} style={{ display: 'none' }} />
              
              {/* Zoom controls */}
              <div className="zoom-controls">
                <button onClick={handleZoomOut} disabled={zoom <= 1}>-</button>
                <span>{zoom.toFixed(1)}x</span>
                <button onClick={handleZoomIn} disabled={zoom >= 3}>+</button>
              </div>
            </>
          )}
        </div>

        {/* Controls */}
        <div className="scanner-controls">
          {cameras.length > 1 && (
            <button className="control-btn" onClick={switchCamera}>
              <FaCamera /> Switch Camera
            </button>
          )}
          
          {mode === 'camera' ? (
            <button 
              className="capture-btn" 
              onClick={captureImage}
              disabled={!isCameraOn}
            >
              <FaCamera /> Capture Image
            </button>
          ) : (
            <button 
              className="scan-btn" 
              onClick={startScanning}
              disabled={!isCameraOn || isScanning}
            >
              {isScanning ? (
                <>
                  <div className="spinner"></div>
                  Scanning...
                </>
              ) : (
                <>
                  <FaQrcode /> Start Scanning
                </>
              )}
            </button>
          )}
        </div>

        {/* Scan Result */}
        {scanResult && (
          <div className="scan-result">
            <div className="result-header">
              <FaCheck className="success-icon" />
              <h4>Scan Successful!</h4>
            </div>
            
            {typeof scanResult === 'string' ? (
              <p className="result-text">{scanResult}</p>
            ) : (
              <div className="result-details">
                <div className="detail-row">
                  <span className="detail-label">Type:</span>
                  <span className="detail-value">{scanResult.type}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Data:</span>
                  <span className="detail-value code">{scanResult.data}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Format:</span>
                  <span className="detail-value">{scanResult.format}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Status:</span>
                  <span className="detail-value valid">
                    {scanResult.valid ? '✅ Valid' : '❌ Invalid'}
                  </span>
                </div>
              </div>
            )}
            
            <div className="result-actions">
              <button className="action-btn secondary" onClick={() => setScanResult(null)}>
                Scan Again
              </button>
              <button className="action-btn primary" onClick={onClose}>
                Use Result
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CameraScanner;