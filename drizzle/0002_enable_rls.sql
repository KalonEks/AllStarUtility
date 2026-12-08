-- PostgREST exposes public tables to the anon key. This app never uses that API:
-- Next.js reads/writes via DATABASE_URL (Postgres role), which bypasses RLS.
-- Enable RLS with no anon/authenticated policies so the API cannot read PII.
ALTER TABLE "public"."users" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."inquiries" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."inquiry_notes" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."inquiry_events" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."email_events" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."consultation_sessions" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."consultation_session_events" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon')
     AND EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
    REVOKE ALL ON TABLE
      "public"."users",
      "public"."inquiries",
      "public"."inquiry_notes",
      "public"."inquiry_events",
      "public"."email_events",
      "public"."consultation_sessions",
      "public"."consultation_session_events"
    FROM anon, authenticated;
  END IF;
END
$$;
