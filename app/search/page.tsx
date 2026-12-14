"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { appsData } from "@/data/apps";
import AppCard from "@/components/AppCard";

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();

  const filteredApps = useMemo(() => {
    if (!q) return appsData;
    return appsData.filter((app) => {
      const title = (app.title ?? "").toLowerCase();
      const category = (app.category ?? "").toLowerCase();
      const shortDescription = (app.shortDescription ?? "").toLowerCase();
      const description = (app.description ?? "").toLowerCase();

      return (
        title.includes(q) ||
        category.includes(q) ||
        shortDescription.includes(q) ||
        description.includes(q)
      );
    });
  }, [q]);

  return (
    <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">
          {q ? `Search results for "${q}"` : "All Apps"}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          {filteredApps.length} {filteredApps.length === 1 ? "app" : "apps"} found
        </p>
      </div>

      {filteredApps.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
          <p className="font-semibold text-gray-800">No apps found</p>
          <p className="text-sm text-gray-500 mt-1">
            We couldn&apos;t find any apps matching &quot;{q}&quot;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {filteredApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <main className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-500">
          Loading search results...
        </main>
      }
    >
      <SearchResultsContent />
    </Suspense>
  );
}