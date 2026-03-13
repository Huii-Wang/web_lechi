import Link from "next/link";

export const metadata = {
  title: "联系我们 | 乐驰方案设计",
  description: "乐驰方案设计联系方式与地址",
};

export default function ContactPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/about" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
          ← 返回关于我们
        </Link>

        <div className="mt-8">
          <h1 className="text-3xl font-bold text-zinc-900">联系我们</h1>
          <p className="mt-2 text-zinc-600">
            欢迎与我们取得联系
          </p>
        </div>

        <div className="mt-12 space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900">公司地址</h2>
            <p className="mt-2 text-zinc-600">
              深圳市南山区科技园南路 XX 号 XX 大厦 X 层
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-zinc-900">联系方式</h2>
            <ul className="mt-4 space-y-2 text-zinc-600">
              <li>商务合作：business@lechi.com</li>
              <li>技术支持：support@lechi.com</li>
              <li>电话：400-xxx-xxxx</li>
              <li>传真：0755-xxxxxxxx</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-zinc-900">工作时间</h2>
            <p className="mt-2 text-zinc-600">
              周一至周五 9:00 - 18:00
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
