import { headers } from "next/headers"
import { NextResponse } from "next/server"

import { getSessionActor } from "../../../lib/session-actor"
import { stripe } from "../../../lib/stripe"

export async function POST() {
    try {
        const headersList = await headers()
        const origin =
            headersList.get("origin") ||
            process.env.BETTER_AUTH_URL ||
            "http://localhost:3000"
        const actor = await getSessionActor()

        if (!actor) {
            return NextResponse.redirect(
                `${origin}/login?next=${encodeURIComponent("/dashboard")}`,
                303
            )
        }

        // Create Checkout Sessions from body params.
        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    // Provide the exact Price ID (for example, price_1234) of the product you want to sell
                    price: "price_1UhYZS3vaGZaNfIXfnoiWxYl",
                    quantity: 1,
                },
            ],
            mode: "payment",
            customer_email: actor.email,
            client_reference_id: actor.id,
            success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
            // Provide a name (for example, hosted_web_0001) to label this Checkout integration and measure its conversion independently
            integration_identifier: "rentora_web_001",
            metadata: {
                plan: "pro",
                customerId: actor.id,
                customerEmail: actor.email,
            },
        })
        return NextResponse.redirect(session.url as string, 303)
    } catch (err) {
        const error = err as { message?: string; statusCode?: number }
        return NextResponse.json(
            { error: error.message },
            { status: error.statusCode || 500 }
        )
    }
}
