import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy - APKNU.COM",
  description:
    "Read the Privacy Policy for APKNU.COM regarding browsing data, cookies, external links, and user privacy.",
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xs text-gray-500 sm:text-sm">
            Last updated: December 2026
          </p>
          <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
            APKNU.COM aapki privacy ki qadar karta hai. Yeh page batata hai ke hamari website use karte waqt kaunsi basic information process ya handle ho sakti hai.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">1. Information We Collect</h2>
          <p className="text-sm leading-7 text-gray-700 sm:text-base">
            APKNU.COM browse karne ke liye kisi account registration ya personal files upload ki zarurat nahi hoti. Standard web analytics, browser type, ya search queries (`?q=...`) sirf site performance aur search experience behtar banane ke liye use ho sakte hain.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">2. Cookies &amp; Third-Party Services</h2>
          <p className="text-sm leading-7 text-gray-700 sm:text-base">
            Website aur third-party services (jaise analytics ya advertising networks) performance measure karne ya relevant content dikhane ke liye cookies ya similar technologies istemal kar sakti hain. Aap apne browser settings se cookies manage ya disable kar sakte hain.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">3. External Links &amp; App Stores</h2>
          <p className="text-sm leading-7 text-gray-700 sm:text-base">
            Hamare pages par Google Play Store ya doosri external websites ke links maujood ho sakte hain. Un external platforms ki privacy policies aur terms unhi ke mutabiq laagu hoti hain, isliye kisi bhi app ko install karne se pehle uski permissions aur developer details zaroor check karein.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">4. Policy Updates</h2>
          <p className="text-sm leading-7 text-gray-700 sm:text-base">
            Zarurat ke mutabiq is Privacy Policy mein tabdeeli ki ja sakti hai. Kisi bhi update ki surat mein is page par updated date ke saath naya version publish kar diya jayega.
          </p>
        </section>
      </article>
    </main>
  );
}