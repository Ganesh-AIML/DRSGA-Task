const express = require('express');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API endpoint to fetch CSV data
app.get('/api/dashboard-data', (req, res) => {
  const results = [];
  const csvPath = path.join(__dirname,'dataset', 'management.csv');

  // Check if file exists
  if (!fs.existsSync(csvPath)) {
    return res.status(404).json({ error: 'CSV file not found' });
  }

  fs.createReadStream(csvPath)
    .pipe(csv())
    .on('data', (data) => {
      // Parse numeric fields
      const parsed = { ...data };
      Object.keys(parsed).forEach(key => {
        if (key !== 'Month' && key !== 'Capacity_Stress_Prediction' && key !== 'Alerts' && key !== 'Recommendations') {
          const num = parseFloat(parsed[key]);
          parsed[key] = isNaN(num) ? parsed[key] : num;
        }
      });
      results.push(parsed);
    })
    .on('end', () => {
      res.json(results);
    })
    .on('error', (error) => {
      res.status(500).json({ error: 'Error reading CSV file', details: error.message });
    });
});

// API endpoint to fetch Quality Audit data
app.get('/api/quality-data', (req, res) => {
  const results = [];
  const csvPath = path.join(__dirname,'dataset', 'hospital_quality_audit_data.csv');

  // Check if file exists
  if (!fs.existsSync(csvPath)) {
    return res.status(404).json({ error: 'Quality audit CSV file not found' });
  }

  fs.createReadStream(csvPath)
    .pipe(csv())
    .on('data', (data) => {
      // Parse numeric fields, but preserve text columns
      const parsed = { ...data };
      Object.keys(parsed).forEach(key => {
        // Don't convert these text columns
        if (key !== 'Month' && 
            key !== 'Alerts_Quality' && 
            key !== 'Recommendations_Quality' && 
            key !== 'Audit_Outcome_Probability') {
          const num = parseFloat(parsed[key]);
          parsed[key] = isNaN(num) ? parsed[key] : num;
        }
      });
      results.push(parsed);
    })
    .on('end', () => {
      res.json(results);
    })
    .on('error', (error) => {
      res.status(500).json({ error: 'Error reading quality CSV file', details: error.message });
    });
});

// API endpoint to fetch Operations data
app.get('/api/operations-data', (req, res) => {
  const results = [];
  const csvPath = path.join(__dirname,'dataset','/hospital_operations_data.csv');

  // Check if file exists
  if (!fs.existsSync(csvPath)) {
    return res.status(404).json({ error: 'Operations CSV file not found' });
  }

  fs.createReadStream(csvPath)
    .pipe(csv())
    .on('data', (data) => {
      // Parse numeric fields, but preserve text columns
      const parsed = { ...data };
      Object.keys(parsed).forEach(key => {
        // Don't convert these text columns
        if (key !== 'Month' && 
            key !== 'Alerts_Ops' && 
            key !== 'Recommendations_Ops') {
          const num = parseFloat(parsed[key]);
          parsed[key] = isNaN(num) ? parsed[key] : num;
        }
      });
      results.push(parsed);
    })
    .on('end', () => {
      res.json(results);
    })
    .on('error', (error) => {
      res.status(500).json({ error: 'Error reading operations CSV file', details: error.message });
    });
});

// API endpoint to fetch NABH Accreditation data
app.get('/api/nabh-data', (req, res) => {
  const results = [];
  const csvPath = path.join(__dirname, 'dataset','hospital_nabh_data.csv');

  // Check if file exists
  if (!fs.existsSync(csvPath)) {
    return res.status(404).json({ error: 'NABH data CSV file not found' });
  }

  fs.createReadStream(csvPath)
    .pipe(csv())
    .on('data', (data) => {
      // Parse numeric fields, but preserve text columns
      const parsed = { ...data };
      Object.keys(parsed).forEach(key => {
        // Don't convert these text columns
        if (key !== 'Month' && 
            key !== 'Alerts_NABH' && 
            key !== 'Recommendations_NABH') {
          const num = parseFloat(parsed[key]);
          parsed[key] = isNaN(num) ? parsed[key] : num;
        }
      });
      results.push(parsed);
    })
    .on('end', () => {
      res.json(results);
    })
    .on('error', (error) => {
      res.status(500).json({ error: 'Error reading NABH CSV file', details: error.message });
    });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api/dashboard-data`);
  console.log(`Quality endpoint: http://localhost:${PORT}/api/quality-data`);
  console.log(`Operations endpoint: http://localhost:${PORT}/api/operations-data`);
  console.log(`NABH endpoint: http://localhost:${PORT}/api/nabh-data`);
});