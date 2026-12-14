"use client";

import { useMemo } from "react";
import type { AppItem } from "@/types/app";
import AppCard from "@/components/AppCard";

interface RelatedAppsSectionProps {
  currentApp?: AppItem;
  allApps?: AppItem[];
}

export default function RelatedAppsSection({
  currentApp,
  allApps,
}: RelatedAppsSectionProps) {
  const relatedApps = useMemo(() => {
    const list = Array.isArray(allApps) ? allApps : [];
    if (!currentApp || list.length === 0) return [];

    const others = list.filter((item) => item.id !== currentApp.id);
    const sameCategory = others.filter(
      (item) => item.categorySlug === currentApp.categorySlug
    );
    const sameType = others.filter(
      (item) => item.type === currentApp.type && item.categorySlug !== currentApp.categorySlug
    );

    return [...sameCategory, ...sameType].slice(0, 4);
  }, [currentApp, allApps]);

  if (relatedApps.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">Related Apps</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {relatedApps.map((item) => (
          <AppCard key={item.id} app={item} />
        ))}
      </div>
    </section>
  );
}