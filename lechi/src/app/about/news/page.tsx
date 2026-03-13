import Link from "next/link";
import { newsItems } from "@/lib/data/news";

export const metadata = {
  title: "新闻动态 | 乐驰方案设计",
  description: "公司新闻与行业动态",
};

export default function NewsPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/about" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
          ← 返回关于我们
        </Link>

        <div className="mt-8">
          <h1 className="text-3xl font-bold text-zinc-900">新闻动态</h1>
          <p className="mt-2 text-zinc-600">
            公司新闻与行业资讯
          </p>
        </div>

        <ul className="mt-12 space-y-8">
          {newsItems.map((news) => (
            <li key={news.id} id={news.id}>
              <article className="border-b border-zinc-200 pb-8">
                <time className="text-sm text-zinc-500">{news.date}</time>
                <h2 className="mt-2 text-xl font-semibold text-zinc-900">{news.title}</h2>
                <p className="mt-2 text-zinc-600">{news.excerpt}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
