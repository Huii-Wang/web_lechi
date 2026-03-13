import Link from "next/link";
import { chips } from "@/lib/data/chips";
import { solutions } from "@/lib/data/solutions";
import { newsItems } from "@/lib/data/news";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            智能芯片 · 方案设计
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300">
            专注于智能芯片与解决方案设计，为工业、消费电子、新能源等领域提供一站式技术服务
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/chips"
              className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-zinc-900 shadow-sm transition hover:bg-zinc-100"
            >
              了解芯片产品
            </Link>
            <Link
              href="/solutions"
              className="rounded-lg border border-zinc-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              查看方案中心
            </Link>
          </div>
        </div>
      </section>

      {/* 智能芯片 */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">智能芯片</h2>
              <p className="mt-2 text-zinc-600">高性能、低功耗的芯片产品线</p>
            </div>
            <Link href="/chips" className="hidden text-sm font-medium text-zinc-600 hover:text-zinc-900 sm:block">
              查看全部 →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {chips.map((chip) => (
              <Link
                key={chip.id}
                href={`/chips/${chip.id}`}
                className="group rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-300 hover:shadow-md"
              >
                <span className="text-xs font-medium text-zinc-500">{chip.category}</span>
                <h3 className="mt-2 text-lg font-semibold text-zinc-900 group-hover:text-zinc-700">
                  {chip.name}
                </h3>
                <p className="mt-2 text-sm text-zinc-600 line-clamp-2">{chip.description}</p>
              </Link>
            ))}
          </div>
          <Link href="/chips" className="mt-6 block text-center text-sm font-medium text-zinc-600 hover:text-zinc-900 sm:hidden">
            查看全部 →
          </Link>
        </div>
      </section>

      {/* 方案中心 */}
      <section className="bg-zinc-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">方案中心</h2>
              <p className="mt-2 text-zinc-600">行业应用解决方案</p>
            </div>
            <Link href="/solutions" className="hidden text-sm font-medium text-zinc-600 hover:text-zinc-900 sm:block">
              查看全部 →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution) => (
              <Link
                key={solution.id}
                href={`/solutions/${solution.id}`}
                className="group rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-300 hover:shadow-md"
              >
                <span className="text-xs font-medium text-zinc-500">{solution.category}</span>
                <h3 className="mt-2 text-lg font-semibold text-zinc-900 group-hover:text-zinc-700">
                  {solution.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-600 line-clamp-2">{solution.description}</p>
              </Link>
            ))}
          </div>
          <Link href="/solutions" className="mt-6 block text-center text-sm font-medium text-zinc-600 hover:text-zinc-900 sm:hidden">
            查看全部 →
          </Link>
        </div>
      </section>

      {/* 技术支持 & 关于我们 */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* 技术支持 */}
            <div className="rounded-xl border border-zinc-200 bg-white p-8">
              <h2 className="text-xl font-bold text-zinc-900">技术支持</h2>
              <p className="mt-2 text-zinc-600">技术文档、资料下载、在线支持</p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/support/docs"
                  className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                >
                  技术文档
                </Link>
                <Link
                  href="/support/downloads"
                  className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                >
                  资料下载
                </Link>
                <Link
                  href="/support/contact"
                  className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                >
                  联系我们
                </Link>
              </div>
            </div>

            {/* 新闻动态 */}
            <div className="rounded-xl border border-zinc-200 bg-white p-8">
              <div className="flex items-end justify-between">
                <h2 className="text-xl font-bold text-zinc-900">新闻动态</h2>
                <Link href="/about/news" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
                  更多 →
                </Link>
              </div>
              <ul className="mt-6 space-y-4">
                {newsItems.slice(0, 3).map((news) => (
                  <li key={news.id}>
                    <Link href={`/about/news#${news.id}`} className="group block">
                      <span className="text-xs text-zinc-500">{news.date}</span>
                      <p className="font-medium text-zinc-900 group-hover:text-zinc-600">{news.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-zinc-900 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">开启合作之旅</h2>
          <p className="mt-4 text-zinc-400">
            如需了解更多产品与方案，欢迎与我们联系
          </p>
          <Link
            href="/about/contact"
            className="mt-8 inline-block rounded-lg bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100"
          >
            联系我们
          </Link>
        </div>
      </section>
    </div>
  );
}
