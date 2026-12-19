import { createRequestHandler } from "react-router";
import { handleContactForm } from "~/server/contactForm";
import { withSecurityHeaders } from "~/server/securityHeaders";

const handleRequest = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE,
);

// Static files (including /assets/*) are served by Workers static assets
// before this Worker runs, so only dynamic requests reach here.
export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact_form") {
      if (request.method !== "POST") {
        return new Response("Method Not Allowed", {
          status: 405,
          headers: { Allow: "POST" },
        });
      }
      return withSecurityHeaders(await handleContactForm(request));
    }

    return withSecurityHeaders(await handleRequest(request));
  },
} satisfies ExportedHandler<Env>;
