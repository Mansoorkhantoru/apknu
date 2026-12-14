import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import { AppItem } from "@/types/app";

export default function AppCard({ app }: { app: AppItem }) {
  return (
    <Link
      href={`/apps/${app.slug}`}
      className="bg-white justify-center border border-gray-200 rounded-xl p-4 hover:shadow-md hover:border-blue-300 transition flex flex-col justify-between gap-4"
    >
      <div className=" items-start flex flex-col justify-center gap-8">
        <img
          src={app.image}
          alt={app.title}
          className="w-120 h-60  rounded-xl object-cover flex-shrink-0 border border-gray-100"
        />
        <div className="min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">
            {app.title}
          </h3>
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">
            {app.shortDescription}
          </p>
        </div>
      </div>

      {/* <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
        <span className="inline-flex items-center gap-1 font-medium">
          <Download className="w-3.5 h-3.5 text-gray-500" />
          {app.downloads}
        </span>
        <span className="text-blue-600 font-semibold inline-flex items-center gap-1">
          Play Store <ExternalLink className="w-3.5 h-3.5" />
        </span>
      </div> */}
    </Link>
  );
}