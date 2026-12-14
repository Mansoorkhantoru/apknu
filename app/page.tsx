import Link from "next/link";
import { appsData } from "@/data/apps";
import PaginatedAppsGrid from "@/components/PaginatedAppsGrid";

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-6 space-y-8">
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">All Apps & Games</h2>
          
        </div>

        <PaginatedAppsGrid items={appsData ?? []} initialCount={4} stepCount={3} />
      </section>
    </main>
  );
}