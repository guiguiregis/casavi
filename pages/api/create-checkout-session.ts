// pages/api/create-checkout-session.js
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);
//const { stripe } = require("stripe");

const stripeClient = stripe;

export default async function handler(req: { body: { email: any; plan: any; }; headers: { origin: any; }; }, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { sessionId: string; }): void; new(): any; }; }; }) {
  const { email,plan } = req.body;

  const prices = await stripeClient.prices.list({
    active: true,
  });

  //console.log(prices.data[plan].id);
  //console.log(prices);
  

  const session = await stripeClient.checkout.sessions.create({
    payment_method_types: ['card'],
    customer_email: email,
    line_items: [
      {
        price: prices.data[plan].id,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: `${req.headers.origin}/success?plan=${plan}`,
    cancel_url: `${req.headers.origin}/success?plan=${plan}`,
  });

  res.status(200).json({ sessionId: session.id });
}
