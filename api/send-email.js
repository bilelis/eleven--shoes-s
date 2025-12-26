import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { items, totalPrice, customer } = req.body;

    try {
        const { data, error } = await resend.emails.send({
            from: 'onboarding@resend.dev', // Use this for testing/development
            to: ['beastfun75@gmail.com'],
            subject: `New Order from ${customer.firstName} ${customer.lastName}`,
            html: `
        <h1>New Order Received</h1>
        <h2>Customer Details</h2>
        <p><strong>Name:</strong> ${customer.firstName} ${customer.lastName}</p>
        <p><strong>Phone:</strong> ${customer.phone}</p>
        <p><strong>Address:</strong> ${customer.address}, ${customer.governorate}</p>
        
        <h2>Order Summary</h2>
        <ul>
          ${items.map(item => `
            <li>
              ${item.name} (Size: ${item.size}) x ${item.quantity} - ${item.price * item.quantity} TND
            </li>
          `).join('')}
        </ul>
        
        <h3>Total: ${totalPrice.toLocaleString()} TND</h3>
        <p><strong>Payment Method:</strong> ${customer.paymentMethod === 'cod' ? 'Cash on Delivery' : customer.paymentMethod}</p>
      `,
        });

        if (error) {
            console.error('Resend error:', error);
            return res.status(400).json({ error });
        }

        return res.status(200).json({ message: 'Order sent successfully', data });
    } catch (err) {
        console.error('Server error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
}
