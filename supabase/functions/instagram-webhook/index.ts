import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

serve(async (req) => {
  const url = new URL(req.url);

  // 1. Meta Webhook Verification (GET)
  if (req.method === "GET") {
    const mode = url.searchParams.get("hub.mode");
    const token = url.searchParams.get("hub.verify_token");
    const challenge = url.searchParams.get("hub.challenge");
    const verifyToken = Deno.env.get("META_VERIFY_TOKEN");

    if (mode === "subscribe" && token && token === verifyToken) {
      return new Response(challenge ?? "", { status: 200 });
    }
    return new Response("Forbidden", { status: 403 });
  }

  // 2. Incoming Instagram Events (POST)
  if (req.method === "POST") {
    try {
      const payload = await req.json();
      const supabase = createClient(
        Deno.env.get("SUPABASE_URL")!,
        Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
      );

      for (const entry of payload.entry ?? []) {
        const igAccountId = String(entry.id ?? "");

        const { data: connection } = await supabase
          .from("channel_connections")
          .select("user_id, page_id")
          .eq("platform", "instagram")
          .limit(1)
          .maybeSingle();

        if (!connection?.user_id) continue;

        // Direct Messages
        for (const msgEvent of entry.messaging ?? []) {
          if (msgEvent.message?.is_echo || !msgEvent.message?.text) continue;
          await supabase.from("reviews").insert({
            user_id: connection.user_id,
            platform: "Instagram Business",
            reviewer_name: msgEvent.sender?.id ?? "Instagram User",
            review_text: msgEvent.message.text,
            rating: 3,
            status: "pending",
          });
        }

        // Post Comments
        for (const change of entry.changes ?? []) {
          if (change.field === "comments" && change.value?.text) {
            await supabase.from("reviews").insert({
              user_id: connection.user_id,
              platform: "Instagram Business",
              reviewer_name: change.value.from?.username ?? "Instagram User",
              review_text: change.value.text,
              rating: 3,
              status: "pending",
            });
          }
        }
      }

      return new Response(JSON.stringify({ received: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err) {
      return new Response(
        JSON.stringify({ error: err instanceof Error ? err.message : "Error" }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
  }

  return new Response("Method Not Allowed", { status: 405 });
});
