import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export async function checkout(products) {
  try {
    let res = await axios.post("http://localhost:3000/api/payment", {
      products,
    });

    if (res.status === 200) {
      const stripe = await stripePromise;
      await stripe.redirectToCheckout({ sessionId: res.data.id });
    }
  } catch (err) {
    console.error("Payment error:", err);
  }
}
