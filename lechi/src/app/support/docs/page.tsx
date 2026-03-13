import Link from "next/link";
import { chips } from "@/lib/data/chips";

export const metadata = {
  title: "技术文档 | 乐驰方案设计",
  description: "芯片开发文档、API 参考、应用笔记",
};

const docCategories = [
  { name: "快速入门", count: 3 },
  { name: "API 参考", count: 5 },
  { name: "应用笔记", count: 8 },
];

export default function DocsPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href="/support" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
          ← 返回技术支持
        </Link>

        <div className="mt-8">
          <h1 className="text-3xl font-bold text-zinc-900">技术文档</h1>
          <p className="mt-2 text-zinc-600">
            芯片开发文档、API 参考、应用笔记与最佳实践
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900">按芯片分类</h2>
            <ul className="mt-4 space-y-3">
              {chips.map((chip) => (
                <li key={chip.id}>
                  <Link
                    href={`/chips/${chip.id}`}
                    className="block rounded-lg border border-zinc-200 p-4 hover:border-zinc-300 hover:bg-zinc-50"
                  >
                    <span className="font-medium text-zinc-900">{chip.name}</span>
                    <p className="mt-1 text-sm text-zinc-600">{chip.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-zinc-900">文档类型</h2>
            <ul className="mt-4 space-y-3">
              {docCategories.map((cat) => (
                <li
                  key={cat.name}
                  className="flex items-center justify-between rounded-lg border border-zinc-200 p-4"
                >
                  <span className="font-medium text-zinc-900">{cat.name}</span>
                  <span className="text-sm text-zinc-500">{cat.count} 篇文档</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
