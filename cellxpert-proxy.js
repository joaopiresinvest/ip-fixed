// Proxy simples para CellXpert API
// Deploy este ficheiro em Replit, Railway, ou similar para obter IP fixo

const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Endpoint principal que reencaminha para CellXpert
app.get('/api/cellxpert', async (req, res) => {
  try {
    // Log do request
    console.log('Proxy request received:', {
      headers: req.headers,
      query: req.query
    });

    // Pegar headers necessários
    const affiliateId = req.headers['affiliateid'];
    const apiKey = req.headers['x-api-key'];
    
    if (!affiliateId || !apiKey) {
      return res.status(400).json({ 
        error: 'Missing affiliateid or x-api-key headers' 
      });
    }

    // URL da CellXpert API
    const cellxpertUrl = 'https://cx-new-ui.cellxpert.com//api/?command=registrations&json=1';
    
    console.log('Calling CellXpert API:', cellxpertUrl);
    console.log('Headers:', { affiliateId, apiKey: apiKey.substring(0, 10) + '...' });

    // Fazer call para CellXpert
    const response = await fetch(cellxpertUrl, {
      method: 'GET',
      headers: {
        'affiliateid': affiliateId,
        'x-api-key': apiKey
      }
    });

    console.log('CellXpert response status:', response.status);

    // Reencaminhar resposta
    if (response.ok) {
      const data = await response.text();
      console.log('Response received, length:', data.length);
      
      // Tentar parse como JSON
      try {
        const jsonData = JSON.parse(data);
        res.json(jsonData);
      } catch (e) {
        // Se não for JSON, retornar como texto
        res.send(data);
      }
    } else {
      const errorText = await response.text();
      console.error('CellXpert error:', response.status, errorText);
      res.status(response.status).json({ 
        error: errorText,
        status: response.status
      });
    }

  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ 
      error: error.message,
      type: 'proxy_error'
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'cellxpert-proxy'
  });
});

// Info sobre IPs
app.get('/ip', (req, res) => {
  res.json({
    clientIP: req.ip || req.connection.remoteAddress,
    forwardedFor: req.headers['x-forwarded-for'],
    realIP: req.headers['x-real-ip']
  });
});

app.listen(PORT, () => {
  console.log(`CellXpert Proxy running on port ${PORT}`);
  console.log('Endpoints:');
  console.log('- GET /api/cellxpert (main proxy)');
  console.log('- GET /health (health check)');
  console.log('- GET /ip (IP info)');
});