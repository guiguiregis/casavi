const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

export default async function handler(req: any, res: any) {
  if (req.method === "POST") {
    try {
      const { email } = req.body;
      //get the customer
      const customers = await stripe.customers.list({
        limit: 1,
        email,
      });

      if (customers && customers.data && customers.data[0]) {
        const customerId = customers.data[0].id;
        const subscriptions = await stripe.subscriptions.list({
          limit: 100,
          customer: customerId,
          status:'all',
      });
      console.log("aand ",subscriptions.data[0]);
        if (subscriptions && subscriptions.data && subscriptions.data[0]) {
          res.send(subscriptions.data[0]);
        } else throw new Error("no subs");

      } else throw new Error("no customers");
    } catch (err: any) {
      res.send(null);
    }
  } else {
    res.setHeader("Allow", "POST");
    res.status(405).end("Method Not Allowed");
  }
}
