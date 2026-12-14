"use client";

import { useMemo, useState } from "react";
import { AppItem } from "@/types/app";
import AppCard from "@/components/AppCard";

interface PaginatedAppsGridProps {
  items: AppItem[];
  initialCount?: number;
  stepCount?: number;
}

export default function PaginatedAppsGrid({
  items,
  initialCount = 4,
  stepCount = 3,
}: PaginatedAppsGridProps) {
  const [visibleCount, setVisibleCount] = useState<number>(initialCount);

  // Sirf click hone par visibleCount badhta hai aur useMemo naya slice compute karta hai
  const visibleApps = useMemo(() => {
    return items.slice(0, visibleCount);
  }, [items, visibleCount]);

  const hasMore = visibleCount < items.length;
  const remainingCount = Math.max(items.length - visibleCount, 0);

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + stepCount, items.length));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {visibleApps.map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </div>

      {hasMore && (
        <div className="flex flex-col items-center gap-2 pt-2">
          <button
            type="button"
            onClick={handleLoadMore}
            className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition cursor-pointer"
          >
            Load More ({Math.min(stepCount, remainingCount)} more)
          </button>
          <span className="text-xs text-gray-500">
            Showing {visibleApps.length} of {items.length}
          </span>
        </div>
      )}
    </div>
  );
}