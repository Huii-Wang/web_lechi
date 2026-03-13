import Link from "next/link";

export const metadata = {
  title: "关于我们 | 乐驰方案设计",
  description: "乐驰方案设计公司介绍、发展历程、企业愿景",
};

export default function AboutPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-zinc-900">关于我们</h1>
        <p className="mt-2 text-zinc-600">专注智能芯片与解决方案设计</p>

        <div className="mt-12 space-y-12">
          <section>
            <h2 className="text-xl font-semibold text-zinc-900">公司简介</h2>
            <p className="mt-4 text-zinc-600 leading-relaxed">
              乐驰方案设计是一家专注于智能芯片与解决方案设计的科技公司。我们致力于为工业控制、
              消费电子、新能源等领域提供高性能、低功耗的芯片产品与完整解决方案，帮助客户快速实现产品化，
              缩短研发周期，降低开发成本。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">发展历程</h2>
            <ul className="mt-4 space-y-4">
              <li className="flex gap-4">
                <span className="text-sm font-medium text-zinc-500">2020</span>
                <span className="text-zinc-600">公司成立，聚焦 MCU 芯片设计</span>
              </li>
              <li className="flex gap-4">
                <span className="text-sm font-medium text-zinc-500">2022</span>
                <span className="text-zinc-600">推出首款物联网 SoC 芯片</span>
              </li>
              <li className="flex gap-4">
                <span className="text-sm font-medium text-zinc-500">2024</span>
                <span className="text-zinc-600">产品线扩展至工业、新能源领域</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">企业愿景</h2>
            <p className="mt-4 text-zinc-600 leading-relaxed">
              成为智能芯片与方案设计领域的领先企业，以创新技术赋能客户，共创智能未来。
            </p>
          </section>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/about/team"
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          >
            团队介绍
          </Link>
          <Link
            href="/about/news"
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            新闻动态
          </Link>
          <Link
            href="/about/contact"
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            联系我们
          </Link>
        </div>
      </div>
    </div>
  );
}
