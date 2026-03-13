import Link from "next/link";
import { notFound } from "next/navigation";
import { solutions } from "@/lib/data/solutions";

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  return {
    title: `${decodeURIComponent(category)}方案 | 乐驰方案设计`,
    description: `${decodeURIComponent(category)}领域应用解决方案`,
  };
}

export default async function SolutionsCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const decodedCategory = decodeURIComponent(category);
  const filtered = solutions.filter((s) => s.category === decodedCategory);
  if (filtered.length === 0) notFound();

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href="/solutions" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
          ← 返回方案中心
        </Link>

        <div className="mt-8">
          <h1 className="text-3xl font-bold text-zinc-900">{decodedCategory}方案</h1>
          <p className="mt-2 text-zinc-600">共 {filtered.length} 个方案</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((solution) => (
            <Link
              key={solution.id}
              href={`/solutions/${solution.id}`}
              className="group rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-300 hover:shadow-md"
            >
              <h2 className="text-xl font-semibold text-zinc-900 group-hover:text-zinc-700">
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
