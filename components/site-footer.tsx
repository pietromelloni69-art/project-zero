import Link from "next/link";
import Logo from "./logo";
import { navLinks } from "./site-header";

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[2fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
            Practical career guidance for students and young professionals making the move
            from university into work.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-mist hover:text-paper">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-paper/10">
        <p className="mx-auto max-w-6xl px-6 py-6 text-xs text-stone">
          © {new Date().getFullYear()} Project Zero. An independent project.
        </p>
      </div>
    </footer>
  );
}
