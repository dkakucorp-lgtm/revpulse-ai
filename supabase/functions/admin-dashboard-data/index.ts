import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const ADMIN_EMAILS = new Set(["dkakucorp@gmail.com"]);

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.replace(/^Bearer\s+/i, "").trim();
    if (!token) {
      return new Response(JSON.stringify({ error: "Missing Authorization token" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const adminClient = createClient(supabaseUrl, serviceKey);

    const { data: authData, error: authErr } = await adminClient.auth.getUser(token);
    const callerEmail = authData?.user?.email?.toLowerCase() || "";
    if (authErr || !ADMIN_EMAILS.has(callerEmail)) {
      return new Response(JSON.stringify({ error: "Forbidden: admin access required" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { data: usersData, error: usersErr } = await adminClient.auth.admin.listUsers({
      page: 1,
      perPage: 100,
    });
    if (usersErr) throw usersErr;

    const users = usersData?.users ?? [];

    const trySelect = async (table: string, limit = 200) => {
      const { data, error } = await adminClient.from(table).select("*").limit(limit);
      return error ? [] : data ?? [];
    };

    const [
      trialSubscriptions,
      channelConnections,
      reviews,
      siteVisits,
      dailyConversionFunnel,
      faqTemplates,
    ] = await Promise.all([
      trySelect("trial_subscriptions", 200),
      trySelect("channel_connections", 200),
      trySelect("reviews", 200),
      trySelect("site_visits", 500),
      trySelect("daily_conversion_funnel", 90),
      trySelect("faq_templates", 50),
    ]);

    return new Response(
      JSON.stringify({
        fetched_at: new Date().toISOString(),
        project_ref: "teqmjllghmtgxxuadhbt",
        summary: {
          total_users: users.length,
          total_trial_subscriptions: trialSubscriptions.length,
          total_channel_connections: channelConnections.length,
          total_reviews: reviews.length,
          total_site_visits: siteVisits.length,
          total_daily_conversion_funnel: dailyConversionFunnel.length,
          total_faq_templates: faqTemplates.length,
        },
        users: users.map((u) => ({
          id: u.id,
          email: u.email,
          created_at: u.created_at,
          last_sign_in_at: u.last_sign_in_at,
          email_confirmed_at: u.email_confirmed_at,
        })),
        trial_subscriptions: trialSubscriptions,
        channel_connections: channelConnections,
        reviews,
        site_visits: siteVisits,
        daily_conversion_funnel: dailyConversionFunnel,
        faq_templates: faqTemplates,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
