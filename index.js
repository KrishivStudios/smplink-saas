const express = require('express');
const app = express();
app.use(express.json());

app.post('/api/commissions', (req, res) => {
    const { clientEmail, serverName, requirements, budget } = req.body;
    res.json({
        success: true,
        aiMessage: `🤖 [SMPLink AI]: Proposal created for ${serverName} (${clientEmail}). Budget: ${budget}. Notification dispatched!`
    });
});

app.listen(3000, () => console.log('SMPLink SaaS running'));
