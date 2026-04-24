import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mockShipments from './mockData.js';
import Anthropic from '@anthropic-ai/sdk';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serve built frontend

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || 'dummy_key', // Fallback for dev if not set
});

// Let's store shipments in memory to allow updates
let shipments = [...mockShipments];

// GET /api/shipments
app.get('/api/shipments', (req, res) => {
  res.json(shipments);
});

// POST /api/shipments/:id/disrupt (Trigger Disruption)
app.post('/api/shipments/:id/disrupt', (req, res) => {
  const { id } = req.params;
  const shipment = shipments.find((s) => s.id === id);
  
  if (shipment) {
    shipment.status = 'disrupted';
    shipment.delay_hours += 24;
    shipment.riskFactors.push('Sudden Disruption Triggered by User');
    res.json(shipment);
  } else {
    res.status(404).json({ error: 'Shipment not found' });
  }
});

// POST /api/shipments/:id/accept-reroute
app.post('/api/shipments/:id/accept-reroute', (req, res) => {
  const { id } = req.params;
  const { newRoute, newEta } = req.body;
  const shipment = shipments.find((s) => s.id === id);
  
  if (shipment) {
    shipment.status = 'on_track';
    shipment.delay_hours = 0; // Or adjust based on new Eta
    if (newRoute) shipment.route = newRoute;
    if (newEta) shipment.eta = newEta;
    shipment.riskFactors = []; // Cleared due to reroute
    res.json(shipment);
  } else {
    res.status(404).json({ error: 'Shipment not found' });
  }
});

// POST /api/analyze
app.post('/api/analyze', async (req, res) => {
  try {
    const { shipmentContext } = req.body;

    if (!process.env.ANTHROPIC_API_KEY) {
      console.warn("ANTHROPIC_API_KEY is not set. Returning mock AI analysis.");
      return res.json({
        summary: "Mock summary: The shipment is delayed due to weather.",
        recommendation: "Mock recommendation: Reroute via safer path.",
        new_eta: "2026-05-10T12:00:00Z",
        severity: "high"
      });
    }

    const prompt = `
You are an expert supply chain analyst. Analyze the following disrupted/at-risk shipment:
${JSON.stringify(shipmentContext, null, 2)}

Provide a JSON response with exactly these keys:
- "summary": A brief 1-2 sentence summary of the issue.
- "recommendation": A brief actionable recommendation to resolve it.
- "new_eta": An estimated new ETA (ISO 8601 string).
- "severity": "low", "medium", or "high".

Return ONLY the JSON. No markdown, no other text.
`;

    const message = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 500,
      temperature: 0.2,
      system: "You output only valid JSON without markdown formatting.",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ]
    });

    const responseText = message.content[0].text.trim();
    // In case the model still includes markdown or prefix, simple regex to extract json
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      res.json(parsed);
    } else {
      res.json(JSON.parse(responseText));
    }
  } catch (error) {
    console.error("AI Analysis Error:", error);
    res.status(500).json({ error: 'Failed to analyze shipment' });
  }
});

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
