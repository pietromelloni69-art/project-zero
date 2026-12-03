import Link from "next/link";

/** The Project Zero wordmark. Change the name here and it updates everywhere. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight ${className}`}
      aria-label="Project Zero home"
    >
      <span
        aria-hidden="true"
        className="grid h-7 w-7 place-items-center rounded-full border-2 border-current text-xs"
      >
        0
      </span>
      Project Zero
    </Link>
  );
}
