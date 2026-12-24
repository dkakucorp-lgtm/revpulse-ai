import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Content-Type": "application/json",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method Not Allowed" }), {
      status: 405,
      headers: CORS_HEADERS,
    });
  }

  try {
    const body = await req.json();
    const type = String(body?.type ?? "").trim(); // "dm" | "comment"
    const message = String(body?.message ?? "").trim();
    const recipientId = String(body?.recipient_id ?? "").trim();
    const commentId = String(body?.comment_id ?? "").trim();
    const requestedPageId = String(body?.recipient_page_id ?? "").trim();
    const userId = String(body?.user_id ?? "").trim();

    if (!message) {
      return new Response(JSON.stringify({ error: "Missing message text." }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }

    if (type !== "dm" && type !== "comment") {
      return new Response(JSON.stringify({ error: "Invalid reply type (expected 'dm' or 'comment')." }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }

    if (type === "dm" && !recipientId) {
      return new Response(JSON.stringify({ error: "Missing recipient_id for Messenger DM." }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }

    if (type === "comment" && !commentId) {
      return new Response(JSON.stringify({ error: "Missing comment_id for Facebook comment reply." }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    let accessToken = "";
    if (userId) {
      const query = supabase
        .from("channel_connections")
        .select("page_id, access_token")
        .eq("user_id", userId)
        .eq("platform", "facebook");

      const { data: rows } = await query.limit(10);
      const matched =
        (requestedPageId && rows?.find((r) => String(r.page_id ?? "") === requestedPageId)) ||
        rows?.[0];
      if (matched?.access_token) {
        accessToken = String(matched.access_token).trim();
      }
    }

    if (!accessToken) {
      accessToken =
        Deno.env.get("FACEBOOK_PAGE_ACCESS_TOKEN") ||
        Deno.env.get("META_PAGE_ACCESS_TOKEN") ||
        "";
    }

    if (!accessToken) {
      return new Response(
        JSON.stringify({ error: "No Facebook Page access token configured for this connection." }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const graphUrl =
      type === "dm"
        ? `https://graph.facebook.com/v21.0/me/messages?access_token=${encodeURIComponent(accessToken)}`
        : `https://graph.facebook.com/v21.0/${encodeURIComponent(commentId)}/comments?access_token=${encodeURIComponent(accessToken)}`;

    const graphPayload =
      type === "dm"
        ? {
            messaging_type: "RESPONSE",
            recipient: { id: recipientId },
            message: { text: message },
          }
        : { message };

    const graphRes = await fetch(graphUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(graphPayload),
    });

    const graphData = await graphRes.json();
    if (!graphRes.ok || graphData?.error) {
      return new Response(
        JSON.stringify({
          error: graphData?.error?.message || `Graph API error (${graphRes.status})`,
          details: graphData?.error ?? null,
        }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    return new Response(JSON.stringify({ ok: true, data: graphData }), {
      status: 200,
      headers: CORS_HEADERS,
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Unexpected error" }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
});
