import Link from "next/link";
import { solutions } from "@/lib/data/solutions";

export const metadata = {
  title: "方案中心 | 乐驰方案设计",
  description: "行业应用解决方案，涵盖工业、消费电子、新能源等领域",
};

const categories = [...new Set(solutions.map((s) => s.category))];

export default function SolutionsPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">方案中心</h1>
          <p className="mt-2 text-zinc-600">
            基于自研芯片的行业应用解决方案，助力客户快速产品化
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          <span className="rounded-full bg-zinc-900 px-4 py-1.5 text-sm font-medium text-white">
            全部
          </span>
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/solutions/category/${encodeURIComponent(cat)}`}
              className="rounded-full border border-zinc-300 px-4 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
            >
              {cat}
            </Link>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => (
            <Link
              key={solution.id}
              href={`/solutions/${solution.id}`}
              className="group rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-300 hover:shadow-md"
            >
              <span className="text-xs font-medium text-zinc-500">{solution.category}</span>
              <h2 className="mt-2 text-xl font-semibold text-zinc-900 group-hover:text-zinc-700">
                {solution.title}
              </h2>
              <p className="mt-3 text-zinc-600">{solution.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
