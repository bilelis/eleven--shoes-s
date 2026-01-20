import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { items, totalPrice, customer } = req.body;
    const orderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const date = new Date().toLocaleString('fr-FR', { timeZone: 'Africa/Tunis' });

    try {
        const { data, error } = await resend.emails.send({
            from: 'ElevenShoes <onboarding@resend.dev>',
            to: ['beastfun75@gmail.com'], // Admin email
            subject: `🚨 ORDER ID: ${orderId} - ACTION REQUIRED`,
            html: `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: 'Inter', system-ui, -apple-system, sans-serif; line-height: 1.5; color: #1a1a1a; margin: 0; padding: 40px; background-color: #ffffff; }
                .container { max-width: 650px; margin: 0 auto; }
                .header { border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: flex-end; }
                .header-title { font-size: 20px; font-weight: 800; text-transform: uppercase; letter-spacing: -0.02em; margin: 0; }
                .header-subtitle { font-size: 12px; color: #666; text-transform: uppercase; letter-spacing: 0.1em; }
                
                .section { margin-bottom: 35px; }
                .section-header { font-size: 11px; font-weight: 700; color: #888; text-transform: uppercase; letter-spacing: 0.1em; border-bottom: 1px solid #efefef; padding-bottom: 8px; margin-bottom: 15px; }
                
                .info-grid { display: grid; grid-template-cols: 1fr 1fr; gap: 20px; }
                .info-item { font-size: 14px; margin-bottom: 10px; }
                .info-label { color: #888; margin-bottom: 2px; display: block; font-size: 12px; }
                .info-value { font-weight: 500; }

                table { width: 100%; border-collapse: collapse; margin-top: 10px; }
                th { text-align: left; padding: 12px 8px; border-bottom: 1px solid #000; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #000; background: #fafafa; }
                td { padding: 12px 8px; border-bottom: 1px solid #eee; font-size: 13px; vertical-align: top; }
                
                .product-name { font-weight: 600; font-size: 14px; display: block; margin-bottom: 2px; }
                .product-meta { font-size: 11px; color: #666; text-transform: uppercase; }
                
                .amount { font-family: 'JetBrains Mono', monospace; text-align: right; }
                .total-row { background: #000; color: #fff; }
                .total-row td { border: none; padding: 15px 12px; font-weight: 700; font-size: 15px; }
                
                .footer { margin-top: 60px; padding-top: 20px; border-top: 1px solid #eee; font-size: 10px; color: #999; }
                .badge { display: inline-block; padding: 2px 6px; background: #f0f0f0; border-radius: 3px; font-size: 10px; font-weight: 600; margin-left: 10px; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <div>
                        <h1 class="header-title">INTERNAL PRODUCTION ORDER</h1>
                        <span class="header-subtitle">ElevenShoes - Logistics & Fulfillment</span>
                    </div>
                </div>

                <div class="section">
                    <div class="section-header">Order Summary</div>
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="info-label">ORDER ID</span>
                            <span class="info-value">#${orderId} <span class="badge">COD</span></span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">DATE & TIME</span>
                            <span class="info-value">${date}</span>
                        </div>
                    </div>
                </div>

                <div class="section">
                    <div class="section-header">Customer & Shipping Details</div>
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="info-label">NAME</span>
                            <span class="info-value">${customer.firstName} ${customer.lastName}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">PHONE</span>
                            <span class="info-value">${customer.phone}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">EMAIL</span>
                            <span class="info-value">${customer.email || 'N/A'}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">GOVERNORATE</span>
                            <span class="info-value">${customer.governorate}</span>
                        </div>
                    </div>
                    <div style="margin-top: 15px;">
                        <span class="info-label">SHIPPING ADDRESS</span>
                        <span class="info-value">${customer.address}</span>
                    </div>
                </div>

                <div class="section">
                    <div class="section-header">Inventory Fulfillment</div>
                    <table>
                        <thead>
                            <tr>
                                <th>Item Particulars</th>
                                <th>Category</th>
                                <th>Qty</th>
                                <th class="amount">Unit Price</th>
                                <th class="amount">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${items.map(item => `
                                <tr>
                                    <td>
                                        <span class="product-name">${item.name}</span>
                                        <span class="product-meta">Size: ${item.size || 'OS'} | ID: ${item.id}</span>
                                    </td>
                                    <td>${item.category}</td>
                                    <td>${item.quantity}</td>
                                    <td class="amount">${item.price.toLocaleString()} TND</td>
                                    <td class="amount">${(item.price * item.quantity).toLocaleString()} TND</td>
                                </tr>
                            `).join('')}
                            <tr class="total-row">
                                <td colspan="4" style="text-align: right; text-transform: uppercase; letter-spacing: 0.1em;">Final Payable Amount</td>
                                <td class="amount">${totalPrice.toLocaleString()} TND</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="footer">
                    CONFIDENTIAL INTERNAL DOCUMENT. This email contains information intended only for the use of ElevenShoes logistics team. 
                    If you are not the intended recipient, please notify the administrator.
                </div>
            </div>
        </body>
        </html>
      `,
        });

        if (error) {
            console.error('Resend error:', error);
            return res.status(400).json({ error });
        }

        return res.status(200).json({ message: 'Order sent successfully', orderId, data });
    } catch (err) {
        console.error('Server error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
}
