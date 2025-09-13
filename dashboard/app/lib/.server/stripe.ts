import Stripe from "stripe";

import { STRIPE_PUBLISHABLE_KEY } from "./stripe.constants";

// Dashboard should only use Stripe's client-side operations
// All server-side Stripe operations should go through the API
export const stripe = new Stripe(STRIPE_PUBLISHABLE_KEY, {
  typescript: true,
  apiVersion: '2024-06-20',
});
