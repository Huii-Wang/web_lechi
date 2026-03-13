import Link from "next/link";
import { notFound } from "next/navigation";
import { solutions } from "@/lib/data/solutions";
import { chips } from "@/lib/data/chips";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const solution = solutions.find((s) => s.id === id);
  if (!solution) return { title: "方案详情 | 乐驰方案设计" };
  return {
    title: `${solution.title} | 乐驰方案设计`,
    description: solution.description,
  };
}

export default async function SolutionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const solution = solutions.find((s) => s.id === id);
  if (!solution) notFound();

  const relatedChips = solution.chipIds
    ? chips.filter((c) => solution.chipIds!.includes(c.id))
    : [];

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/solutions" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
          ← 返回方案中心
        </Link>

        <article className="mt-8">
          <span className="text-xs font-medium text-zinc-500">{solution.category}</span>
          <h1 className="mt-2 text-3xl font-bold text-zinc-900">{solution.title}</h1>
          <p className="mt-4 text-lg text-zinc-600">{solution.description}</p>

          {relatedChips.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-semibold text-zinc-900">推荐芯片</h2>
              <ul className="mt-3 space-y-2">
                {relatedChips.map((chip) => (
                  <li key={chip.id}>
                    <Link
                      href={`/chips/${chip.id}`}
                      className="text-zinc-600 hover:text-zinc-900 hover:underline"
                    >
                      {chip.name} — {chip.description}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-12 flex gap-4">
            <Link
              href="/support/contact"
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
            >
              获取方案支持
            </Link>
            <Link
              href="/chips"
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
            >
              查看芯片产品
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
