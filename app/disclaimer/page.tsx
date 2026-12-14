import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Disclaimer - APKNU.COM",
  description:
    "Read the Disclaimer for APKNU.COM covering informational content, third-party apps, trademarks, and external links.",
};

export default function DisclaimerPage() {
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
            Disclaimer
          </h1>
          <p className="text-xs text-gray-500 sm:text-sm">
            Last updated: December 2026
          </p>
          <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
            APKNU.COM par maujood tamam maloomat sirf general informational aur educational maqsad ke liye faraham ki jaati hain.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">1. No Guarantee of Accuracy or Availability</h2>
          <p className="text-sm leading-7 text-gray-700 sm:text-base">
            Hum koshish karte hain ke app descriptions, guides aur links updated rahen, lekin kisi bhi application ke features, availability, pricing, ya compatibility ki 100% guarantee nahi di ja sakti. Developers waqt ke sath apps mein tabdeeli ya unhe remove kar sakte hain.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">2. Third-Party Apps &amp; External Links</h2>
          <p className="text-sm leading-7 text-gray-700 sm:text-base">
            APKNU.COM aksar users ko official app stores ya external pages par redirect karta hai. Hum kisi third-party application ke behavior, permissions, data handling ya terms of service ke zimmedar nahi hain. Kisi bhi app ko install karne se pehle user reviews aur permissions zaroor check karein.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">3. Trademarks &amp; Intellectual Property</h2>
          <p className="text-sm leading-7 text-gray-700 sm:text-base">
            Is website par zikr kiye gaye tamam app names, logos, brand names aur trademarks unke respective owners aur developers ki milkiyat hain.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">4. Legal &amp; Privacy Responsibility</h2>
          <p className="text-sm leading-7 text-gray-700 sm:text-base">
            Communication, call/screen recording, location tools ya kisi bhi utility app ka istemal karte waqt apne ilaqe ke qawaneen aur doosron ki privacy ka khayal rakhna user ki apni zimmedari hai.
          </p>
        </section>
      </article>
    </main>
  );
}