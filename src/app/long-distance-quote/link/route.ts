export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Standalone landing page so marketing analytics never see the claim code.
// The email carries the code as text, not as part of this URL.
export function GET() {
  if (process.env.AKIGO_WEBSITE_QUOTE_LINK_ENABLED !== "1") {
    return new Response(null, { status: 302, headers: {
      Location: "/long-distance-quote", "Cache-Control": "no-store",
    } });
  }
  return new Response(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Link your quote | AkiGO</title>
<style>body{margin:0;background:#090c08;color:#f8f9f6;font:1rem/1.6 system-ui,sans-serif;padding:clamp(1rem,5vw,4rem)}
main{max-width:36rem;margin:4vh auto;background:#151a11;padding:clamp(1rem,5vw,2.5rem);border:1px solid #414c36;border-radius:1.5rem}
h1{line-height:1.15}strong{color:#bded7b}a{color:#c3f787}li{margin-bottom:.55em}.button{display:inline-block;background:#96ed08;color:#11180a;padding:.65em 1em;border-radius:.7em;text-decoration:none;font-weight:700;margin-right:.6em}a:focus-visible{outline:2px solid #fff;outline-offset:4px}</style></head>
<body><main><h1>Link your quote</h1><ol>
<li>Copy the <strong>quote link code</strong> from your confirmation email.</li>
<li>Open AkiGO Rider. Sign in or create a Rider account and verify the email address you used for the request.</li>
<li>Go to <strong>Rides → My Quotes → Link a website quote</strong> and paste the code.</li>
</ol><p><a class="button" href="akigo:///my-long-distance-quotes">Open AkiGO Rider</a>
<a href="/ride">Get the Rider app</a></p><p>The code expires after 24 hours. If it expired or you need help, <a href="/contact">contact AkiGO support</a> with your quote reference, not your code.</p>
</main></body></html>`, {
    headers: {
      "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store, private",
      "Referrer-Policy": "no-referrer", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
      "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
