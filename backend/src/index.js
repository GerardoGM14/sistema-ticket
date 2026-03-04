const express = require('express');
const cors = require('cors');
const ticketRoutes = require('./routes/ticketRoutes');
const settingsRoutes = require('./routes/settingsRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Main Routes
app.use('/api/tickets', ticketRoutes);
// Mantenemos el /api/print directo por compatibilidad temporal con el frontend
app.use('/api/print', require('./controllers/ticketController').printTicket);
app.use('/api/settings', settingsRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Ticket system backend running with Classes structure' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
