import Link from "next/link";
import { chips } from "@/lib/data/chips";

export const metadata = {
  title: "智能芯片 | 乐驰方案设计",
  description: "高性能、低功耗的智能芯片产品线，涵盖MCU、SoC、专用芯片等",
};

export default function ChipsPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">智能芯片</h1>
          <p className="mt-2 text-zinc-600">
            高性能、低功耗的芯片产品线，为各类应用提供核心算力支持
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {chips.map((chip) => (
            <Link
              key={chip.id}
              href={`/chips/${chip.id}`}
              className="group rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-300 hover:shadow-md"
            >
              <span className="text-xs font-medium text-zinc-500">{chip.category}</span>
              <h2 className="mt-2 text-xl font-semibold text-zinc-900 group-hover:text-zinc-700">
                {chip.name}
              </h2>
              <p className="mt-3 text-zinc-600">{chip.description}</p>
              {chip.specs && chip.specs.length > 0 && (
                <ul className="mt-4 space-y-1 text-sm text-zinc-500">
                  {chip.specs.slice(0, 3).map((spec, i) => (
                    <li key={i}>• {spec}</li>
                  ))}
                </ul>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
