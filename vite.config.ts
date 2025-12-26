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
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // Placeholder, we will handle it with middleware below
        bypass: (req, res, options) => {
          // Custom middleware to handle API calls locally
          if (req.url === '/api/send-email' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => {
              body += chunk.toString();
            });
            req.on('end', async () => {
              try {
                const { items, totalPrice, customer } = JSON.parse(body);
                // Hardcoded key for local dev convenience as per user session
                const resend = new Resend('re_eeLwJ2fT_9KYbjofUm7SdpHcD1WWE8ocb');

                const { data, error } = await resend.emails.send({
                  from: 'onboarding@resend.dev',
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
                  res.statusCode = 400;
                  res.end(JSON.stringify({ error }));
                  return;
                }

                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ message: 'Order sent successfully', data }));
              } catch (err) {
                console.error('Server error:', err);
                res.statusCode = 500;
                res.end(JSON.stringify({ error: 'Internal server error' }));
              }
            });
            return true; // Bypass the proxy
          }
        }
      }
    }
  },
  plugins: [react()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
