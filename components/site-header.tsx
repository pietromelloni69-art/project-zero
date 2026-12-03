import Link from "next/link";
import Logo from "./logo";

// One list drives both the desktop and the mobile menu.
export const navLinks = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#explore", label: "Explore careers" },
  { href: "/about", label: "About" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-paper/10 bg-ink/95 text-paper backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-mist transition-colors hover:text-paper"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#explore"
            className="rounded-full bg-paper px-5 py-2 text-sm font-medium text-ink transition-colors hover:bg-sand"
          >
            Get started
          </Link>
        </nav>

        {/* Mobile menu: a native <details> element, so it works without JavaScript. */}
        <details className="group relative md:hidden">
          <summary
            aria-label="Open menu"
            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-paper/20 [&::-webkit-details-marker]:hidden"
          >
            <span aria-hidden="true" className="text-lg leading-none group-open:hidden">
              ☰
            </span>
            <span aria-hidden="true" className="hidden text-lg leading-none group-open:inline">
              ✕
            </span>
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 top-12 flex w-56 flex-col rounded-2xl border border-paper/10 bg-ink p-2 shadow-xl"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-4 py-3 text-paper hover:bg-paper/10"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
