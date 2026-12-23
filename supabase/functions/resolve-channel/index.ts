import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function normalizeChannel(platform: string, rawInput: string) {
  const trimmed = rawInput.trim();
  const cleanHandle = trimmed.replace(/^@+/, "");

  switch (platform) {
    case "instagram": {
      const urlMatch = trimmed.match(/instagram\.com\/([a-zA-Z0-9._]+)/i);
      const slug = urlMatch ? urlMatch[1] : cleanHandle;
      if (!slug || slug.includes(" ")) {
        return { ok: false, error: "Enter a valid Instagram @handle or profile URL." };
      }
      return {
        ok: true,
        page_id: slug.toLowerCase(),
        page_name: `@${slug}`,
        raw_input: trimmed,
      };
    }
    case "facebook": {
      const urlMatch = trimmed.match(/facebook\.com\/([^/?#]+)/i);
      const slug = urlMatch ? urlMatch[1] : cleanHandle;
      if (!slug || slug.includes(" ")) {
        return { ok: false, error: "Enter a valid Facebook Page URL, @handle, or Page ID." };
      }
      return {
        ok: true,
        page_id: slug,
        page_name: slug,
        raw_input: trimmed,
      };
    }
    case "yelp": {
      const urlMatch = trimmed.match(/yelp\.com\/biz\/([^/?#]+)/i);
      const slug = urlMatch ? urlMatch[1] : cleanHandle;
      if (!slug || slug.includes(" ")) {
        return { ok: false, error: "Enter a valid Yelp business slug or URL." };
      }
      return {
        ok: true,
        page_id: slug,
        page_name: slug.replace(/-/g, " "),
        raw_input: trimmed,
      };
    }
    case "trustpilot": {
      const urlMatch = trimmed.match(/trustpilot\.com\/review\/([^/?#]+)/i);
      const domain = (urlMatch ? urlMatch[1] : trimmed)
        .replace(/^https?:\/\//i, "")
        .replace(/\/.*$/, "");
      if (!domain || !domain.includes(".")) {
        return { ok: false, error: "Enter a valid domain (e.g. yourdomain.com) or Trustpilot URL." };
      }
      return {
        ok: true,
        page_id: domain.toLowerCase(),
        page_name: domain.toLowerCase(),
        raw_input: trimmed,
      };
    }
    case "google":
    default: {
      if (trimmed.length < 3) {
        return { ok: false, error: "Enter a valid Google Business name, Place ID, or Maps URL." };
      }
      return {
        ok: true,
        page_id: trimmed,
        page_name: trimmed,
        raw_input: trimmed,
      };
    }
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { platform, input } = await req.json();
    if (!platform || !input) {
      return new Response(
        JSON.stringify({ ok: false, error: "Missing platform or input." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const result = normalizeChannel(String(platform), String(input));
    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: err instanceof Error ? err.message : "Invalid request" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
