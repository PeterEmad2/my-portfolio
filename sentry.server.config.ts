// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://13f314af7d222a5bf9fb56b667dd96a5@o4511013193580544.ingest.de.sentry.io/4511013207605328",

  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1.0,

  enableLogs: process.env.NODE_ENV !== "production",

  sendDefaultPii: false,
});
