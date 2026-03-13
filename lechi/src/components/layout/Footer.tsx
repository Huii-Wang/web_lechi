import Link from "next/link";

const footerLinks = {
  products: [
    { href: "/chips", label: "智能芯片" },
    { href: "/solutions", label: "方案中心" },
  ],
  support: [
    { href: "/support", label: "技术支持" },
    { href: "/support/docs", label: "技术文档" },
    { href: "/support/downloads", label: "资料下载" },
  ],
  company: [
    { href: "/about", label: "关于我们" },
    { href: "/about/team", label: "团队介绍" },
    { href: "/about/news", label: "新闻动态" },
    { href: "/about/contact", label: "联系我们" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="text-lg font-semibold text-zinc-900">
              乐驰方案设计
            </Link>
            <p className="mt-3 text-sm text-zinc-600">
              专注于智能芯片与解决方案设计，为客户提供一站式技术服务。
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900">产品与服务</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-zinc-600 hover:text-zinc-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900">技术支持</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-zinc-600 hover:text-zinc-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900">公司</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-zinc-600 hover:text-zinc-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-200 pt-8">
          <p className="text-center text-sm text-zinc-500">
            © {new Date().getFullYear()} 乐驰方案设计. 保留所有权利.
          </p>
        </div>
      </div>
    </footer>
  );
}
