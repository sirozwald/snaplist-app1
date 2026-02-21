import express from 'express';
import { createServer as createViteServer } from 'vite';
import Stripe from 'stripe';
import cors from 'cors';
import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import * as db from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-change-this';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());
  app.use(cookieParser());

  // Middleware to authenticate user
  const authenticateToken = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  };

  // Auth Routes
  app.post('/api/register', (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
      
      const user = db.createUser(email, password);
      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);
      
      res.cookie('token', token, { httpOnly: true });
      res.json({ user: { id: user.id, email: user.email } });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const user = db.findUserByEmail(email);
    
    if (!user || !db.bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);
    res.cookie('token', token, { httpOnly: true });
    res.json({ user: { id: user.id, email: user.email } });
  });

  app.post('/api/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ message: 'Logged out' });
  });

  app.get('/api/me', authenticateToken, (req: any, res) => {
    const user = db.findUserById(req.user.id);
    res.json({ user });
  });

  // Listing Routes
  app.post('/api/listings', authenticateToken, (req: any, res) => {
    const { title, content, imageUrl } = req.body;
    const listing = db.createListing(req.user.id, title, content, imageUrl);
    res.json(listing);
  });

  app.get('/api/listings', authenticateToken, (req: any, res) => {
    const listings = db.getListingsByUser(req.user.id);
    res.json(listings);
  });

  // Initialize Stripe
  const getStripe = () => {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) return null;
    return new Stripe(key, { apiVersion: '2024-12-18.acacia' as any });
  };

  // Stripe Routes
  app.post('/api/create-checkout-session', async (req, res) => {
    const stripe = getStripe();
    
    if (!stripe) {
      console.error('Stripe API key is missing.');
      return res.status(500).json({ 
        error: 'Payment system not configured. Please add STRIPE_SECRET_KEY to .env file.' 
      });
    }

    try {
      const { plan } = req.body;
      
      let priceAmount = 2900; // Default $29
      let productName = 'SnapList Pro';

      if (plan === 'Enterprise') {
        priceAmount = 9900;
        productName = 'SnapList Enterprise';
      }

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: productName,
                description: 'Monthly subscription to SnapList AI tools',
              },
              unit_amount: priceAmount,
              recurring: {
                interval: 'month',
              },
            },
            quantity: 1,
          },
        ],
        mode: 'subscription',
        success_url: `${req.headers.origin}/?payment_success=true`,
        cancel_url: `${req.headers.origin}/?payment_canceled=true`,
      });

      res.json({ url: session.url });
    } catch (error: any) {
      console.error('Stripe error:', error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite Middleware (for development)
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production static file serving
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
