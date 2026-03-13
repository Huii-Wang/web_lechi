import Link from "next/link";

export const metadata = {
  title: "技术支持 | 乐驰方案设计",
  description: "技术文档、资料下载、在线技术支持",
};

const supportItems = [
  {
    title: "技术文档",
    description: "开发文档、API 参考、应用笔记",
    href: "/support/docs",
    icon: "📄",
  },
  {
    title: "资料下载",
    description: "数据手册、SDK、开发工具",
    href: "/support/downloads",
    icon: "📥",
  },
  {
    title: "技术支持",
    description: "提交工单、技术咨询、联系我们",
    href: "/support/contact",
    icon: "💬",
  },
];

export default function SupportPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">技术支持</h1>
          <p className="mt-2 text-zinc-600">
            获取技术文档、开发资料，或联系我们的技术团队
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {supportItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-xl border border-zinc-200 bg-white p-8 shadow-sm transition hover:border-zinc-300 hover:shadow-md"
            >
              <span className="text-3xl">{item.icon}</span>
              <h2 className="mt-4 text-xl font-semibold text-zinc-900 group-hover:text-zinc-700">
                {item.title}
              </h2>
              <p className="mt-2 text-zinc-600">{item.description}</p>
              <span className="mt-4 inline-block text-sm font-medium text-zinc-600 group-hover:text-zinc-900">
                进入 →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-16 rounded-xl border border-zinc-200 bg-zinc-50 p-8">
          <h2 className="text-lg font-semibold text-zinc-900">常见问题</h2>
          <ul className="mt-4 space-y-3 text-zinc-600">
            <li>• 如何获取芯片数据手册？请前往「资料下载」页面</li>
            <li>• 开发过程中遇到问题？可提交技术支持工单或发送邮件</li>
            <li>• 需要定制方案？请联系商务团队</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
