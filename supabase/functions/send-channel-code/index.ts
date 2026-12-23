import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const operatorEmail = "support@revpulse.tools";

    // Branch 1: Operator alert on channel connection failure
    if (body.alertType === "channel_failure") {
      if (!resendApiKey) {
        return new Response(
          JSON.stringify({ sent: false, reason: "RESEND_API_KEY not configured" }),
          { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "RevPulse Alerts <support@revpulse.tools>",
          to: [operatorEmail],
          subject: `[RevPulse Alert] Channel Connection Failed (${body.platformName || body.platformKey})`,
          html: `
            <h3>Channel Connection Failure</h3>
            <p><strong>Customer Email:</strong> ${body.customerEmail || "Unknown"}</p>
            <p><strong>User ID:</strong> ${body.userId || "Unknown"}</p>
            <p><strong>Platform:</strong> ${body.platformName || body.platformKey}</p>
            <p><strong>Raw Input:</strong> ${body.rawInput || "N/A"}</p>
            <p><strong>Stage:</strong> ${body.stage || "N/A"}</p>
            <p><strong>Reason:</strong> ${body.reason || "Unknown error"}</p>
          `,
        }),
      });

      return new Response(
        JSON.stringify({ sent: res.ok }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Branch 2: 6-digit verification code to customer
    const { email, platformName, pageIdentifier, code } = body;
    if (!email || !code) {
      return new Response(
        JSON.stringify({ sent: false, error: "Missing email or code" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!resendApiKey) {
      return new Response(
        JSON.stringify({ sent: false, reason: "RESEND_API_KEY not configured" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "RevPulse <support@revpulse.tools>",
        to: [email],
        subject: `${code} is your RevPulse verification code`,
        html: `
          <p>Use the 6-digit code below to confirm ownership of <strong>${pageIdentifier}</strong> on <strong>${platformName}</strong>:</p>
          <h2 style="letter-spacing: 6px; font-family: monospace;">${code}</h2>
          <p>This code expires in 10 minutes.</p>
        `,
      }),
    });

    return new Response(
      JSON.stringify({ sent: res.ok }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ sent: false, error: err instanceof Error ? err.message : "Error" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
