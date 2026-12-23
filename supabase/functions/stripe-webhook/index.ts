import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import Stripe from "https://esm.sh/stripe@14.21.0?target=deno";

const stripeSecret = Deno.env.get("STRIPE_SECRET_KEY") || "";
const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET") || "";
const stripe = new Stripe(stripeSecret, {
  apiVersion: "2024-06-20",
  httpClient: Stripe.createFetchHttpClient(),
});

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature || !webhookSecret) {
    return new Response("Missing stripe-signature or STRIPE_WEBHOOK_SECRET", { status: 400 });
  }

  const rawBody = await req.text();
  let event: Stripe.Event;

  try {
    event = await stripe.webhooks.constructEventAsync(rawBody, signature, webhookSecret);
  } catch (err) {
    return new Response(
      `Webhook signature verification failed: ${err instanceof Error ? err.message : "unknown"}`,
      { status: 400 }
    );
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const adminClient = createClient(supabaseUrl, serviceKey);

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const customerEmail = (
        session.customer_details?.email ||
        session.customer_email ||
        ""
      ).toLowerCase();

      if (customerEmail) {
        const amountTotal = session.amount_total ?? 0; // in cents
        const planTier = amountTotal >= 7900 ? "pro_79" : "starter_29";

        await adminClient
          .from("trial_subscriptions")
          .update({
            plan_status: "active",
            plan_tier: planTier,
            updated_at: new Date().toISOString(),
          })
          .ilike("email", customerEmail);
      }
    }

    if (event.type === "customer.subscription.deleted") {
      const sub = event.data.object as Stripe.Subscription;
      const customerId = typeof sub.customer === "string" ? sub.customer : sub.customer?.id;
      if (customerId) {
        const customer = (await stripe.customers.retrieve(customerId)) as Stripe.Customer;
        const email = (customer.email || "").toLowerCase();
        if (email) {
          await adminClient
            .from("trial_subscriptions")
            .update({
              plan_status: "cancelled",
              plan_tier: null,
              updated_at: new Date().toISOString(),
            })
            .ilike("email", email);
        }
      }
    }

    return new Response(JSON.stringify({ received: true, type: event.type }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Handler error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
});
