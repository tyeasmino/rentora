import "server-only"

import Stripe from "stripe"

/** Same initialization as the Stripe quickstart doc. */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string)
