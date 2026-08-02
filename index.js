// ==============================================================================
// SMPLink SaaS Cloud Platform - Multi-Tenant Webhooks & AI Commission Server
// Developer: Krishiv PB (@Krylo-60) | Studio: Krishiv Studios
// ==============================================================================

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// In-Memory Order & Commission Log
const orders = [];
const commissions = [];

// Tebex / CraftingStore Webhook Endpoint
app.post('/api/webhooks/store', (req, res) => {
    const payload = req.body;
    const orderId = `SMP-${Date.now()}`;
    
    const newOrder = {
        orderId,
        player: payload.player || 'UnknownPlayer',
        package: payload.package || 'VIP Membership',
        amount: payload.amount || '$15.00',
        timestamp: new Date().toISOString()
    };
    orders.push(newOrder);

    console.log(`[SMPLink Webhook] Order received: ${orderId} for player ${newOrder.player}`);
    res.json({ status: 'SUCCESS', orderId, message: 'Webhook processed and dispatched to Minecraft server.' });
});

// AI Commission Quote & Booking Endpoint
app.post('/api/commissions', (req, res) => {
    const { clientEmail, serverName, requirements, budget } = req.body;
    
    const commissionId = `COMM-${Math.floor(1000 + Math.random() * 9000)}`;
    const newComm = {
        commissionId,
        clientEmail,
        serverName,
        requirements,
        budget,
        createdAt: new Date().toISOString()
    };
    commissions.push(newComm);

    res.json({
        success: true,
        commissionId,
        aiMessage: `🤖 [KRISHIV STUDIOS AI SALES AGENT]
--------------------------------------------------
Hello ${serverName || 'Client'}!
Your custom commission request (${commissionId}) has been logged in SMPLink SaaS.

Project Summary: ${requirements}
Selected Budget Tier: ${budget}
Status: Assigned to Lead Architect Krishiv PB (@Krylo-60)
Notification dispatched to Krylobloxyt@gmail.com!`
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`⚡ SMPLink SaaS Engine listening on port ${PORT}`));
