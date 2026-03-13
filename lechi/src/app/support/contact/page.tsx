import Link from "next/link";

export const metadata = {
  title: "技术支持联系 | 乐驰方案设计",
  description: "提交技术工单、获取技术支持",
};

export default function SupportContactPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/support" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
          ← 返回技术支持
        </Link>

        <div className="mt-8">
          <h1 className="text-3xl font-bold text-zinc-900">技术支持</h1>
          <p className="mt-2 text-zinc-600">
            遇到技术问题？请通过以下方式联系我们
          </p>
        </div>

        <div className="mt-12 space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900">联系方式</h2>
            <ul className="mt-4 space-y-2 text-zinc-600">
              <li>邮箱：support@lechi.com</li>
              <li>电话：400-xxx-xxxx</li>
              <li>工作时间：周一至周五 9:00-18:00</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-zinc-900">提交工单</h2>
            <p className="mt-2 text-zinc-600">
              请将问题描述、芯片型号、应用场景等信息发送至 support@lechi.com，
              我们将在 1-2 个工作日内回复。
            </p>
          </div>

          <Link
            href="/about/contact"
            className="inline-block text-sm font-medium text-zinc-600 hover:text-zinc-900"
          >
            查看完整联系方式 →
          </Link>
        </div>
      </div>
    </div>
  );
}
