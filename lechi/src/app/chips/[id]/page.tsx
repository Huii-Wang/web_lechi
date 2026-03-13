import Link from "next/link";
import { notFound } from "next/navigation";
import { chips } from "@/lib/data/chips";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const chip = chips.find((c) => c.id === id);
  if (!chip) return { title: "芯片详情 | 乐驰方案设计" };
  return {
    title: `${chip.name} | 乐驰方案设计`,
    description: chip.description,
  };
}

export default async function ChipDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const chip = chips.find((c) => c.id === id);
  if (!chip) notFound();

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/chips" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
          ← 返回芯片列表
        </Link>

        <article className="mt-8">
          <span className="text-xs font-medium text-zinc-500">{chip.category}</span>
          <h1 className="mt-2 text-3xl font-bold text-zinc-900">{chip.name}</h1>
          <p className="mt-4 text-lg text-zinc-600">{chip.description}</p>

          {chip.specs && chip.specs.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-semibold text-zinc-900">技术规格</h2>
              <ul className="mt-3 space-y-2">
                {chip.specs.map((spec, i) => (
                  <li key={i} className="flex items-center gap-2 text-zinc-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-12 flex gap-4">
            <Link
              href="/solutions"
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
            >
              查看相关方案
            </Link>
            <Link
              href="/support/contact"
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
            >
              获取技术支持
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
