import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";


// https://vitejs.dev/config/
import { Resend } from 'resend';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    {
      name: 'api-mock-server',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url === '/api/send-email' && req.method === 'POST') {
            let body = '';
            for await (const chunk of req) {
              body += chunk;
            }

            try {
              const { items, totalPrice, customer } = JSON.parse(body);
              const orderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

              // Local mock email via Resend
              const resend = new Resend('re_eeLwJ2fT_9KYbjofUm7SdpHcD1WWE8ocb');
              const { data, error } = await resend.emails.send({
                from: 'onboarding@resend.dev',
                to: ['beastfun75@gmail.com'],
                subject: `🚨 NEW ORDER RECEIVED - ${orderId}`,
                html: `
                  <div style="font-family: sans-serif; max-width: 600px; padding: 20px;">
                    <h1 style="color: #4A0E0E;">New Order Notification</h1>
                    <p><strong>Order ID:</strong> ${orderId}</p>
                    <p><strong>Customer:</strong> ${customer.firstName} ${customer.lastName}</p>
                    <p><strong>Phone:</strong> ${customer.phone}</p>
                    <p><strong>Email:</strong> ${customer.email}</p>
                    <p><strong>Address:</strong> ${customer.address}, ${customer.governorate}</p>
                    <hr/>
                    <h3>Items</h3>
                    <ul>
                      ${items.map(item => `<li>${item.name} (Taille: ${item.size}) x ${item.quantity} - ${item.price} TND</li>`).join('')}
                    </ul>
                    <h2>Total: ${totalPrice.toLocaleString()} TND</h2>
                  </div>
                `,
              });

              if (error) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error }));
                return;
              }

              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ message: 'Order sent successfully', orderId, data }));
            } catch (err) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Internal server error' }));
            }
            return;
          }
          next();
        });
      }
    }
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
