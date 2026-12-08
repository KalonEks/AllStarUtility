import { NextResponse } from "next/server";

const EXPECTED_ACTION = "contact";

function expectedHostnames() {
  const configured = (process.env.TURNSTILE_HOSTNAMES ?? "")
    .split(",")
    .map((hostname) => hostname.trim().toLowerCase())
    .filter(Boolean);
  const production = process.env.NODE_ENV === "production";
  if (configured.length > 0) {
    const hosts = production ? configured.filter((hostname) => hostname !== "localhost" && hostname !== "127.0.0.1") : configured;
    return new Set(hosts);
  }
  if (!production) return new Set(["localhost", "127.0.0.1"]);
  const hosts = new Set(["all-star-utility.vercel.app", "allstarutilities.com", "www.allstarutilities.com"]);
  try {
    const appHost = new URL(process.env.APP_URL || "").hostname.toLowerCase();
    if (appHost && appHost !== "localhost" && appHost !== "127.0.0.1") hosts.add(appHost);
  } catch {
    // APP_URL is optional. The known production hosts still apply.
  }
  return hosts;
}

export function turnstileRejected() {
  return NextResponse.json({ error: "Complete the security check and try again." }, { status: 403 });
}

export async function verifyTurnstileToken(token: unknown, remoteIp: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY || process.env.TURNSTILE_SECRET || "";
  if (!secret) return process.env.NODE_ENV !== "production";
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) return false;

  const hostnames = expectedHostnames();
  if (hostnames.size === 0) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp && remoteIp !== "unknown") body.set("remoteip", remoteIp);

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10_000),
      body,
    });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean; action?: string; hostname?: string };
    return result.success === true && result.action === EXPECTED_ACTION && hostnames.has((result.hostname || "").toLowerCase());
  } catch {
    return false;
  }
}
