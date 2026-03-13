import Link from "next/link";

export const metadata = {
  title: "资料下载 | 乐驰方案设计",
  description: "数据手册、SDK、开发工具下载",
};

const downloadItems = [
  { name: "LC-MCU-001 数据手册", type: "PDF", size: "2.1 MB" },
  { name: "LC-SoC-001 数据手册", type: "PDF", size: "3.5 MB" },
  { name: "LC-ASIC-001 数据手册", type: "PDF", size: "1.8 MB" },
  { name: "SDK v1.2.0", type: "ZIP", size: "45 MB" },
  { name: "开发工具包", type: "ZIP", size: "120 MB" },
];

export default function DownloadsPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href="/support" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
          ← 返回技术支持
        </Link>

        <div className="mt-8">
          <h1 className="text-3xl font-bold text-zinc-900">资料下载</h1>
          <p className="mt-2 text-zinc-600">
            数据手册、SDK、开发工具等资料
          </p>
        </div>

        <div className="mt-12">
          <div className="overflow-hidden rounded-xl border border-zinc-200">
            <table className="min-w-full divide-y divide-zinc-200">
              <thead className="bg-zinc-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-zinc-900">文件名</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-zinc-900">类型</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-zinc-900">大小</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-zinc-900">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 bg-white">
                {downloadItems.map((item) => (
                  <tr key={item.name} className="hover:bg-zinc-50">
                    <td className="px-6 py-4 text-sm font-medium text-zinc-900">{item.name}</td>
                    <td className="px-6 py-4 text-sm text-zinc-600">{item.type}</td>
                    <td className="px-6 py-4 text-sm text-zinc-600">{item.size}</td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
                      >
                        下载
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
