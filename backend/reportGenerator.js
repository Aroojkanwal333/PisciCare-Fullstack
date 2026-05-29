const PDFDocument = require('pdfkit');

// Get last 7 days date range
const getLast7Days = () => {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 7);
  return { start, end };
};

// Fetch all report data from MongoDB
const fetchReportData = async (db, farmerId, pondId) => {
  const { start, end } = getLast7Days();

  const pondFilter = pondId === 'all'
    ? { farmer_id: farmerId }
    : { pond_id: pondId, farmer_id: farmerId };

  const sensorFilter = pondId === 'all'
    ? { timestamp: { $gte: start, $lte: end } }
    : { pond_id: pondId, timestamp: { $gte: start, $lte: end } };

  const alertFilter = pondId === 'all'
    ? { farmer_id: farmerId, timestamp: { $gte: start, $lte: end } }
    : { pond_id: pondId, farmer_id: farmerId, timestamp: { $gte: start, $lte: end } };

  const ponds = await db.collection('ponds').find(pondFilter).toArray();
  const sensorData = await db.collection('sensor_data').find(sensorFilter).toArray();
  const alerts = await db.collection('alerts').find(alertFilter).toArray();
  const farmer = await db.collection('farmers').findOne({ farmer_id: farmerId });

  return { ponds, sensorData, alerts, farmer };
};

// Calculate averages from sensor data
const calculateAverages = (sensorData) => {
  if (!sensorData.length) return {
    ph: 0, temperature: 0, water_level: 0, turbidity: 0,
    minPh: 0, maxPh: 0, minTemp: 0, maxTemp: 0
  };

  const totals = sensorData.reduce((acc, reading) => {
    acc.ph += reading.ph || 0;
    acc.temperature += reading.temperature || 0;
    acc.water_level += reading.water_level || 0;
    acc.turbidity += reading.turbidity || 0;
    return acc;
  }, { ph: 0, temperature: 0, water_level: 0, turbidity: 0 });

  const count = sensorData.length;
  return {
    ph: (totals.ph / count).toFixed(2),
    temperature: (totals.temperature / count).toFixed(2),
    water_level: (totals.water_level / count).toFixed(2),
    turbidity: (totals.turbidity / count).toFixed(2),
    minPh: Math.min(...sensorData.map(r => r.ph || 0)).toFixed(2),
    maxPh: Math.max(...sensorData.map(r => r.ph || 0)).toFixed(2),
    minTemp: Math.min(...sensorData.map(r => r.temperature || 0)).toFixed(2),
    maxTemp: Math.max(...sensorData.map(r => r.temperature || 0)).toFixed(2),
  };
};

// Generate the PDF — receives db from index.js (no new connection)
const generatePDF = async (res, db, farmerId, pondId) => {
  const { ponds, sensorData, alerts, farmer } = await fetchReportData(db, farmerId, pondId);
  const averages = calculateAverages(sensorData);
  const { start, end } = getLast7Days();

  const doc = new PDFDocument({ margin: 50, size: 'A4' });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=PisciCare-Report-${Date.now()}.pdf`);
  doc.pipe(res);

  // ── COLORS ────────────────────────────────────────────────────────────────
  const BLUE = '#1a4a6b';
  const LIGHT_BLUE = '#2980b9';
  const GREEN = '#27ae60';
  const RED = '#e74c3c';
  const ORANGE = '#f39c12';
  const GRAY = '#7f8c8d';
  const LIGHT_GRAY = '#ecf0f1';
  const WHITE = '#ffffff';

  // ── HEADER ────────────────────────────────────────────────────────────────
  doc.rect(0, 0, 595, 100).fill(BLUE);
  doc.fontSize(28).fillColor(WHITE).font('Helvetica-Bold').text('PisciCare', 50, 25);
  doc.fontSize(12).fillColor(WHITE).font('Helvetica')
    .text('Smart Fish Farming Management System', 50, 58);
  doc.fontSize(10).fillColor(WHITE)
    .text('Performance Report — Last 7 Days', 50, 75);
  doc.fontSize(10).fillColor(WHITE).text(
    `Generated: ${new Date().toLocaleDateString('en-PK', { day: '2-digit', month: 'long', year: 'numeric' })}`,
    400, 40, { width: 150, align: 'right' }
  );
  doc.text(
    `Period: ${start.toLocaleDateString()} - ${end.toLocaleDateString()}`,
    400, 58, { width: 150, align: 'right' }
  );

  doc.moveDown(4);

  // ── FARMER INFO ───────────────────────────────────────────────────────────
  doc.rect(50, 115, 495, 70).fill(LIGHT_GRAY);
  doc.fontSize(13).fillColor(BLUE).font('Helvetica-Bold')
    .text('Farmer Information', 65, 125);
  doc.fontSize(10).fillColor('#2c3e50').font('Helvetica');
  doc.text(`Name: ${farmer ? farmer.full_name : 'N/A'}`, 65, 142);
  doc.text(`Email: ${farmer ? farmer.email : 'N/A'}`, 65, 156);
  doc.text(`Phone: ${farmer ? farmer.phone : 'N/A'}`, 300, 142);
  doc.text(`Farmer ID: ${farmer ? farmer.farmer_id : farmerId}`, 300, 156);

  doc.y = 200;

  // ── WATER QUALITY SUMMARY ─────────────────────────────────────────────────
  doc.rect(50, doc.y, 495, 25).fill(LIGHT_BLUE);
  doc.fontSize(13).fillColor(WHITE).font('Helvetica-Bold')
    .text('Water Quality Summary', 65, doc.y + 6);
  doc.y += 35;

  const boxWidth = 110;
  const boxHeight = 70;
  const startX = 50;
  const gap = 12;

  const params = [
    { label: 'Avg pH', value: averages.ph, unit: '', min: averages.minPh, max: averages.maxPh, color: GREEN },
    { label: 'Avg Temperature', value: averages.temperature, unit: '°C', min: averages.minTemp, max: averages.maxTemp, color: ORANGE },
    { label: 'Avg Water Level', value: averages.water_level, unit: 'm', min: '-', max: '-', color: LIGHT_BLUE },
    { label: 'Avg Turbidity', value: averages.turbidity, unit: 'NTU', min: '-', max: '-', color: '#8e44ad' },
  ];

  params.forEach((param, i) => {
    const x = startX + i * (boxWidth + gap);
    const y = doc.y;
    doc.rect(x, y, boxWidth, boxHeight).fill(param.color);
    doc.fontSize(9).fillColor(WHITE).font('Helvetica-Bold')
      .text(param.label, x + 5, y + 8, { width: boxWidth - 10, align: 'center' });
    doc.fontSize(20).fillColor(WHITE).font('Helvetica-Bold')
      .text(`${param.value}${param.unit}`, x + 5, y + 22, { width: boxWidth - 10, align: 'center' });
    doc.fontSize(8).fillColor(WHITE).font('Helvetica')
      .text(`Min: ${param.min}  Max: ${param.max}`, x + 5, y + 52, { width: boxWidth - 10, align: 'center' });
  });

  doc.y += boxHeight + 15;
  doc.fontSize(10).fillColor(GRAY).font('Helvetica')
    .text(`Total sensor readings in period: ${sensorData.length}`, 50, doc.y);
  doc.y += 20;

  // ── POND PERFORMANCE ──────────────────────────────────────────────────────
  doc.rect(50, doc.y, 495, 25).fill(LIGHT_BLUE);
  doc.fontSize(13).fillColor(WHITE).font('Helvetica-Bold')
    .text('Pond Performance Comparison', 65, doc.y + 6);
  doc.y += 35;

  doc.rect(50, doc.y, 495, 22).fill(BLUE);
  doc.fontSize(9).fillColor(WHITE).font('Helvetica-Bold');
  doc.text('Pond Name', 58, doc.y + 6);
  doc.text('Location', 168, doc.y + 6);
  doc.text('Volume (m³)', 278, doc.y + 6);
  doc.text('Fish Species', 368, doc.y + 6);
  doc.text('Feed Type', 468, doc.y + 6);
  doc.y += 22;

  ponds.forEach((pond, index) => {
    const rowBg = index % 2 === 0 ? WHITE : LIGHT_GRAY;
    doc.rect(50, doc.y, 495, 22).fill(rowBg);
    doc.fontSize(8).fillColor('#2c3e50').font('Helvetica');
    const fishSpecies = pond.fish_stocked
      ? pond.fish_stocked.map(f => f.species || f).join(', ') : 'N/A';
    const feedType = pond.feeding_schedule
      ? pond.feeding_schedule.feed_type || 'N/A' : 'N/A';
    const volume = pond.dimensions
      ? pond.dimensions.volume_cubic_m || 'N/A' : 'N/A';
    doc.text(pond.pond_name || 'N/A', 58, doc.y + 7, { width: 100 });
    doc.text(pond.location || 'N/A', 168, doc.y + 7, { width: 100 });
    doc.text(String(volume), 278, doc.y + 7, { width: 80 });
    doc.text(fishSpecies, 368, doc.y + 7, { width: 90 });
    doc.text(feedType, 468, doc.y + 7, { width: 70 });
    doc.y += 22;
  });

  doc.y += 15;

  // ── FEEDING SCHEDULE ──────────────────────────────────────────────────────
  doc.rect(50, doc.y, 495, 25).fill(LIGHT_BLUE);
  doc.fontSize(13).fillColor(WHITE).font('Helvetica-Bold')
    .text('Feeding Schedule Summary', 65, doc.y + 6);
  doc.y += 35;

  ponds.forEach((pond) => {
    if (!pond.feeding_schedule) return;
    const fs = pond.feeding_schedule;
    doc.rect(50, doc.y, 495, 18).fill(LIGHT_GRAY);
    doc.fontSize(10).fillColor(BLUE).font('Helvetica-Bold')
      .text(pond.pond_name, 58, doc.y + 4);
    doc.y += 18;
    doc.fontSize(9).fillColor('#2c3e50').font('Helvetica');
    doc.text(`Feed Type: ${fs.feed_type || 'N/A'}`, 58, doc.y + 4);
    doc.text(`Amount: ${fs.amount_per_feeding_kg || 'N/A'} kg`, 200, doc.y + 4);
    doc.text(`Automated: ${fs.automated ? 'Yes' : 'No'}`, 370, doc.y + 4);
    doc.y += 16;
    if (fs.times && fs.times.length) {
      doc.text(`Feeding Times: ${fs.times.join(', ')}`, 58, doc.y + 4);
      doc.y += 16;
    }
    doc.y += 5;
  });

  doc.y += 10;

  // ── ALERTS ────────────────────────────────────────────────────────────────
  if (doc.y > 650) doc.addPage();

  doc.rect(50, doc.y, 495, 25).fill(LIGHT_BLUE);
  doc.fontSize(13).fillColor(WHITE).font('Helvetica-Bold')
    .text('Alerts & Threshold Violations', 65, doc.y + 6);
  doc.y += 35;

  const critical = alerts.filter(a => a.severity === 'critical').length;
  const medium = alerts.filter(a => a.severity === 'medium').length;
  const resolved = alerts.filter(a => a.status === 'resolved').length;

  const alertBoxes = [
    { label: 'Total Alerts', value: alerts.length, color: BLUE },
    { label: 'Critical', value: critical, color: RED },
    { label: 'Medium', value: medium, color: ORANGE },
    { label: 'Resolved', value: resolved, color: GREEN },
  ];

  alertBoxes.forEach((box, i) => {
    const x = 50 + i * 126;
    doc.rect(x, doc.y, 118, 50).fill(box.color);
    doc.fontSize(9).fillColor(WHITE).font('Helvetica-Bold')
      .text(box.label, x + 5, doc.y + 8, { width: 108, align: 'center' });
    doc.fontSize(22).fillColor(WHITE).font('Helvetica-Bold')
      .text(String(box.value), x + 5, doc.y + 22, { width: 108, align: 'center' });
  });

  doc.y += 65;

  if (alerts.length > 0) {
    doc.rect(50, doc.y, 495, 20).fill(BLUE);
    doc.fontSize(8).fillColor(WHITE).font('Helvetica-Bold');
    doc.text('Parameter', 58, doc.y + 5);
    doc.text('Pond', 138, doc.y + 5);
    doc.text('Value', 218, doc.y + 5);
    doc.text('Threshold', 278, doc.y + 5);
    doc.text('Severity', 358, doc.y + 5);
    doc.text('Date', 428, doc.y + 5);
    doc.y += 20;

    alerts.slice(0, 10).forEach((alert, index) => {
      if (doc.y > 720) doc.addPage();
      const rowBg = index % 2 === 0 ? WHITE : LIGHT_GRAY;
      doc.rect(50, doc.y, 495, 20).fill(rowBg);
      const severityColor = alert.severity === 'critical' ? RED
        : alert.severity === 'medium' ? ORANGE : GREEN;
      const date = alert.timestamp
        ? new Date(alert.timestamp).toLocaleDateString() : 'N/A';
      doc.fontSize(8).fillColor('#2c3e50').font('Helvetica');
      doc.text(alert.parameter || 'N/A', 58, doc.y + 5, { width: 75 });
      doc.text(alert.pond_id || 'N/A', 138, doc.y + 5, { width: 75 });
      doc.text(String(alert.value || 'N/A'), 218, doc.y + 5, { width: 55 });
      doc.text(`${alert.threshold_min}-${alert.threshold_max} ${alert.unit || ''}`, 278, doc.y + 5, { width: 75 });
      doc.fillColor(severityColor).text(alert.severity || 'N/A', 358, doc.y + 5, { width: 65 });
      doc.fillColor('#2c3e50').text(date, 428, doc.y + 5, { width: 80 });
      doc.y += 20;
    });

    if (alerts.length > 10) {
      doc.fontSize(9).fillColor(GRAY).font('Helvetica')
        .text(`... and ${alerts.length - 10} more alerts`, 50, doc.y + 5);
      doc.y += 20;
    }
  } else {
    doc.fontSize(10).fillColor(GREEN).font('Helvetica')
      .text('✓ No alerts in the last 7 days. All parameters within safe range.', 58, doc.y);
    doc.y += 20;
  }

  // ── FOOTER ────────────────────────────────────────────────────────────────
  const footerY = 780;
  doc.rect(0, footerY, 595, 60).fill(BLUE);
  doc.fontSize(9).fillColor(WHITE).font('Helvetica')
    .text('PisciCare — Smart Fish Farming Management System', 50, footerY + 10, { align: 'center', width: 495 });
  doc.text('This report is auto-generated. For queries contact your farm administrator.',
    50, footerY + 25, { align: 'center', width: 495 });
  doc.fontSize(8).fillColor(WHITE)
    .text(`Report ID: RPT-${Date.now()}`, 50, footerY + 40, { align: 'center', width: 495 });

  doc.end();
};

module.exports = { generatePDF };