import Link from "next/link";

const categories = [
  { name: "Communication", slug: "communication" },
  { name: "Tools", slug: "tools" },
  { name: "Security", slug: "security" },
  { name: "Photography", slug: "photography" },
  { name: "Productivity", slug: "productivity" },
];

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Search Apps", href: "/search" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Disclaimer", href: "/disclaimer" },
];
export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-white text-gray-600">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand Info */}
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-block text-xl font-bold tracking-tight text-gray-900"
            >
              APKNU<span className="text-emerald-600">.COM</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-500">
              Android apps, useful utilities, security guides aur official Play Store links ka authentic directory.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
              Categories
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/search?q=${encodeURIComponent(cat.name)}`}
                    className="transition hover:text-emerald-600"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-emerald-600"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-gray-100 pt-6 text-xs text-gray-500 sm:flex-row">
          <p>© 2026 APKNU.COM. All rights reserved.</p>
          <p>
            Disclaimer: All trademarks &amp; app icons belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}