const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Mock Data for Demo (Steam API often requires Auth/Rate limiting)
const MOCK_SKINS = [
    { id: 1, name: "AK-47 | Asiimov", price: 45.50, trend: "up" },
    { id: 2, name: "AWP | Dragon Lore", price: 12000.00, trend: "stable" },
    { id: 3, name: "M4A4 | Howl", price: 3500.00, trend: "up" },
    { id: 4, name: "Glock-18 | Fade", price: 1200.00, trend: "down" }
];

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/api/prices', async (req, res) => {
    // In a real app, we would fetch from Steam Market API here
    // const response = await axios.get('https://steamcommunity.com/market/priceoverview/...');
    
    // Logic: If current price is 5% lower than avg history, BUY
    const data = MOCK_SKINS.map(skin => {
        const volatility = (Math.random() * 0.04 - 0.02); // +/- 2%
        const current_price = parseFloat((skin.price * (1 + volatility)).toFixed(2));
        
        // Calculate average of history + current
        const history = [40, 42, 41, 44, 45.5]; // simplified mock history
        const avg = history.reduce((a,b) => a+b, 0) / history.length;
        
        let recommendation = "HOLD";
        if (current_price < avg * 0.95) recommendation = "BUY 🟢";
        if (current_price > avg * 1.05) recommendation = "SELL 🔴";

        return {
            ...skin,
            current_price,
            recommendation
        };
    });
    
    res.json({
        timestamp: new Date(),
        items: data
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});