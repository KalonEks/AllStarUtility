import Image from "next/image";
import Link from "next/link";
import { business, navItems } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative pb-20 md:pb-0">
      <div className="container-page footer-main grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-16 place-items-center overflow-hidden rounded-xl border border-white/10 bg-black/40 p-1">
              <Image src="/images/all-star-utilities-logo.png" alt="All-Star Utilities logo" width={96} height={96} className="h-full w-full object-contain" />
            </span>
            <p className="text-xl font-black text-white">{business.name}</p>
          </div>
          <p className="mt-2 max-w-md text-sm leading-6 text-white/72">
            Twin Cities sewer and water specialists for residential and commercial work. Family-owned and operated since {business.founded}.
          </p>
          <p className="mt-4 text-sm text-white/72">
            <span className="font-bold text-white">Address: </span>
            {business.primaryAddress}
          </p>
          <div className="mt-3 text-sm text-white/72">
            <p className="font-bold text-white">Operating Hours</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>{business.hours.weekdays}</li>
              <li>{business.hours.weekend}</li>
            </ul>
          </div>
        </div>
        <div>
          <p className="font-black text-white">Contact</p>
          <div className="mt-3 grid gap-2 text-sm text-white/82">
            <a className="transition hover:text-[#3b8ff0]" href={`tel:${business.phoneHref}`}>{business.phone}</a>
            <a className="font-bold text-[var(--brand)] transition hover:text-[var(--brand-soft)]" href={`tel:${business.emergencyPhoneHref}`}>
              24/7 Emergency: {business.emergencyPhone}
            </a>
            <p>Fax: {business.fax}</p>
            {business.email.includes("PLACEHOLDER") ? (
              <span className="text-white/55">Email pending confirmation</span>
            ) : (
              <a className="transition hover:text-[#3b8ff0]" href={`mailto:${business.email}`}>{business.email}</a>
            )}
          </div>
        </div>
        <div>
          <p className="font-black text-white">Site Map</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-white/78">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="no-underline transition-[color,font-weight] hover:font-bold hover:text-[var(--brand)]">{item.label}</Link>
            ))}
            <Link href="/contact" className="no-underline transition-[color,font-weight] hover:font-bold hover:text-[var(--brand)]">Contact</Link>
          </div>
        </div>
      </div>
      <div className="container-page flex flex-wrap items-center justify-center gap-x-4 gap-y-2 py-6 text-center text-xs text-white/45">
        <Link href="/privacy-policy" className="no-underline transition hover:text-white">Privacy Policy</Link>
        <Link href="/terms-of-use" className="no-underline transition hover:text-white">Terms of Use</Link>
        <Link href="/disclaimer" className="no-underline transition hover:text-white">Disclaimer</Link>
        <p>
          © {new Date().getFullYear()}{" "}
          <Link href="/" className="no-underline transition hover:text-white">{business.name}</Link>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
}
