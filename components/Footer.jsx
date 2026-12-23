import Link from "next/link";
import Image from "next/image";

const PRACTICE_LINKS = [
  { label: "10,200+ Interview Problems", href: "/" },
  { label: "17-Language Playground", href: "/playground" },
  { label: "ATS Resume Builder", href: "/resume-builder" },
  { label: "108 Project Ideas", href: "/project-ideas" },
];

const MAIN_SITE_LINKS = [
  { label: "Main Website", href: "https://mohitdecodes.in" },
  { label: "Engineering E-Books (₹59)", href: "https://mohitdecodes.in/ebooks" },
  { label: "Live Cohort (₹199/mo)", href: "https://mohitdecodes.in/premium-course" },
  { label: "Developer Roadmaps", href: "https://mohitdecodes.in/roadmaps" },
  { label: "Technical Blogs", href: "https://mohitdecodes.in/blogs" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "https://mohitdecodes.in/privacy" },
  { label: "Terms of Service", href: "https://mohitdecodes.in/terms" },
  { label: "Refund Policy", href: "https://mohitdecodes.in/refund-policy" },
  { label: "Pricing Policy", href: "https://mohitdecodes.in/pricing-policy" },
  { label: "About", href: "https://mohitdecodes.in/about" },
  { label: "Contact", href: "https://mohitdecodes.in/contact" },
];

export default function Footer() {
  return (
    <footer className="no-print mt-auto w-full border-t border-border bg-surface text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-2.5">
            <a href="https://mohitdecodes.in" className="inline-flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border">
                <Image
                  src="/images/logo.jpeg"
                  alt="MohitDecodes"
                  width={36}
                  height={36}
                  className="h-full w-full object-cover object-top"
                />
              </span>
              <span className="font-heading text-base font-bold tracking-tight">
                MohitDecodes
              </span>
            </a>
            <p className="text-xs text-muted leading-relaxed">
              Free browser-based coding interview lab, 17-language playground, ATS resume builder, and 108 engineering project blueprints by Mohit Kumar.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-muted mb-3">
              Practice Tools
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {PRACTICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-foreground/80 hover:text-violet-500 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-muted mb-3">
              Learn &amp; Resources
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {MAIN_SITE_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-foreground/80 hover:text-violet-500 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-muted mb-3">
              Policies &amp; Support
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-foreground/80 hover:text-violet-500 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
          <p>© {new Date().getFullYear()} Mohit Decodes · Operated by Mohit Kumar (India).</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="https://mohitdecodes.in/privacy" className="hover:text-foreground">
              Privacy Policy
            </a>
            <a href="https://mohitdecodes.in/terms" className="hover:text-foreground">
              Terms
            </a>
            <a href="https://mohitdecodes.in/contact" className="hover:text-foreground">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
