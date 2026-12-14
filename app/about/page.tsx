import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ShieldCheck, Smartphone, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - APKNU.COM",
  description:
    "Learn about APKNU.COM — our mission, app guides, categories, and official store links.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      <article className="space-y-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <header className="space-y-2 border-b border-gray-100 pb-6">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            About APKNU.COM
          </h1>
          <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
            APKNU.COM ek app discovery aur helpful guide platform hai jahan users ko mobile applications, features, safety tips aur official store links ek jagah milte hain.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Our Mission</h2>
          <p className="text-sm leading-7 text-gray-700 sm:text-base">
            Hamara maqsad users ko clear, easy-to-read guides aur trusted sources ke zariye sahi application chunne mein madad dena hai—chahe woh communication, security, photography, productivity ya daily utility tools hon.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 space-y-2">
            <Smartphone className="h-5 w-5 text-emerald-600" />
            <h3 className="font-semibold text-gray-900">Curated App Guides</h3>
            <p className="text-xs leading-6 text-gray-600 sm:text-sm">
              Har app ke features, use cases, tips aur FAQs aasan zuban mein samjhayein jaate hain.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 space-y-2">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h3 className="font-semibold text-gray-900">Privacy &amp; Safety First</h3>
            <p className="text-xs leading-6 text-gray-600 sm:text-sm">
              Hum permissions, privacy aur official app stores se download karne ki hamesha rehnumai karte hain.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 space-y-2">
            <Search className="h-5 w-5 text-emerald-600" />
            <h3 className="font-semibold text-gray-900">Quick Search &amp; Browse</h3>
            <p className="text-xs leading-6 text-gray-600 sm:text-sm">
              Categories aur search ke zariye zaroori apps aur related tools jaldi dhoondein.
            </p>
          </div>
        </section>

        <section className="space-y-3 border-t border-gray-100 pt-6">
          <h2 className="text-xl font-bold text-gray-900">Disclaimer</h2>
          <p className="text-sm leading-7 text-gray-700 sm:text-base">
            APKNU.COM par maujood app names, logos, descriptions aur external links sirf informational purpose ke liye hain. Sab trademarks aur apps unke respective developers ya owners ki milkiyat hain.
          </p>
        </section>
      </article>
    </main>
  );
}