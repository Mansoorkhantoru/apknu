import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Download, ExternalLink, Tag } from "lucide-react";
import { appsData } from "@/data/apps";
import RelatedAppsSection from "@/components/RelatedAppsSection";
import FormattedDescription from "@/components/FormattedDescription";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return appsData.map((app) => ({
    slug: app.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = appsData.find((item) => item.slug === slug);

  if (!app) {
    return {
      title: "App Not Found - APKNU.COM",
    };
  }

  return {
    title: `${app.title} - APKNU.COM`,
    description: app.shortDescription,
    openGraph: {
      title: `${app.title} - APKNU.COM`,
      description: app.shortDescription,
      images: app.image ? [{ url: app.image, alt: app.title }] : [],
    },
  };
}

async function AppDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const app = appsData.find((item) => item.slug === slug);

  if (!app) {
    notFound();
  }

  const downloadUrl =
    app.playStoreUrl || (app as { link?: string }).link || "";

  const relatedApps = appsData.filter(
    (item) => item.slug !== app.slug && item.categorySlug === app.categorySlug
  );

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Apps
        </Link>

        <Link
          href={`/search?q=${encodeURIComponent(app.category)}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 transition hover:bg-gray-200"
        >
          <Tag className="h-3.5 w-3.5 text-emerald-600" />
          {app.category}
        </Link>
      </div>

      <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <img
            src={app.image}
            alt={app.title}
            className="h-28 w-28 shrink-0 rounded-2xl border border-gray-100 object-cover shadow-xs"
          />

          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {app.category}
              </span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                Official Store Link
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              {app.title}
            </h1>

            <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
              {app.shortDescription}
            </p>

            <div className="pt-2">
              {downloadUrl ? (
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
                >
                  <Download className="h-4 w-4" />
                  Download App
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5 text-sm font-medium text-gray-500">
                  Download link not available
                </span>
              )}
            </div>
          </div>
        </div>

        <hr className="my-8 border-gray-200" />

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Complete Guide &amp; Overview</h2>
          <FormattedDescription text={app.description} />
        </section>
      </article>

      {relatedApps.length > 0 && (
        <div className="mt-12">
          <RelatedAppsSection currentApp={app} allApps={appsData} />
        </div>
      )}
    </>
  );
}

export default function AppDetailPage({ params }: PageProps) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-sm text-gray-500">
            Loading app details...
          </div>
        }
      >
        <AppDetailContent params={params} />
      </Suspense>
    </main>
  );
}