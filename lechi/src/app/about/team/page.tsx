import Link from "next/link";

export const metadata = {
  title: "团队介绍 | 乐驰方案设计",
  description: "乐驰方案设计核心团队与组织架构",
};

const teamMembers = [
  { name: "技术研发团队", desc: "资深芯片设计工程师，具备多年行业经验" },
  { name: "方案应用团队", desc: "为客户提供定制化方案设计与技术支持" },
  { name: "商务与运营", desc: "负责客户对接、项目管理与市场拓展" },
];

export default function TeamPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/about" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
          ← 返回关于我们
        </Link>

        <div className="mt-8">
          <h1 className="text-3xl font-bold text-zinc-900">团队介绍</h1>
          <p className="mt-2 text-zinc-600">
            汇聚行业精英，专注技术创新
          </p>
        </div>

        <div className="mt-12 space-y-8">
          <p className="text-zinc-600 leading-relaxed">
            乐驰方案设计拥有一支经验丰富的技术团队，核心成员来自国内外知名芯片企业，
            在 MCU、SoC、模拟电路等领域具备深厚的技术积累。我们坚持以客户需求为导向，
            持续投入研发，为客户提供优质的产品与服务。
          </p>

          <div className="space-y-6">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="rounded-xl border border-zinc-200 bg-white p-6"
              >
                <h3 className="font-semibold text-zinc-900">{member.name}</h3>
                <p className="mt-2 text-zinc-600">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
