import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  try {
    const payload = await req.json();
    const record = payload.record ?? {};
    const email = record.email ?? "Unknown email";
    const createdAt = record.created_at ?? new Date().toISOString();
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const operatorEmail = Deno.env.get("ADMIN_ALERT_EMAIL") ?? "support@revpulse.tools";

    if (!resendApiKey) {
      return new Response(
        JSON.stringify({ sent: false, reason: "RESEND_API_KEY not configured" }),
        { status: 200, headers: { "Content-Type": "application/json" } }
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
        subject: `[RevPulse] New Subscriber Signup: ${email}`,
        html: `
          <h3>New Subscriber Signed Up</h3>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>User ID:</strong> ${record.id ?? "N/A"}</p>
          <p><strong>Signed Up At:</strong> ${createdAt}</p>
        `,
      }),
    });

    return new Response(
      JSON.stringify({ sent: res.ok }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ sent: false, error: err instanceof Error ? err.message : "Error" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }
});
