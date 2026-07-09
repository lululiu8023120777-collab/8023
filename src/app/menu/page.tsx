import Link from "next/link";
import {
  ArrowLeft,
  BookOpenText,
  CalendarDays,
  CheckCircle2,
  Headphones,
  HeartHandshake,
  LayoutDashboard,
  MoonStar,
  Settings2,
  Sparkles,
  UserRound,
} from "lucide-react";

const menuItems = [
  {
    title: "每日能量卡",
    description: "抽取今日提醒，接住情绪与注意力。",
    icon: Sparkles,
    tone: "from-[#86d7ff] to-[#b997ff]",
  },
  {
    title: "文章列表",
    description: "阅读关系、情绪、成长与内在秩序。",
    icon: BookOpenText,
    tone: "from-[#9fc8ff] to-[#ff9fd0]",
  },
  {
    title: "音频陪伴",
    description: "冥想、睡前、独处时的声音陪伴。",
    icon: Headphones,
    tone: "from-[#b8a6ff] to-[#86e1ff]",
  },
  {
    title: "打卡页",
    description: "记录今天的状态，积累温柔的连续性。",
    icon: CheckCircle2,
    tone: "from-[#ffabd4] to-[#91d6ff]",
  },
  {
    title: "我的会员",
    description: "查看会员状态、到期时间与成长轨迹。",
    icon: UserRound,
    tone: "from-[#8ee4e0] to-[#d2a7ff]",
  },
  {
    title: "后台内容管理",
    description: "发布卡片、文章、音频与会员内容。",
    icon: LayoutDashboard,
    tone: "from-[#9cb7ff] to-[#f5a7cf]",
  },
];

const rituals = [
  "晨间抽卡",
  "午后阅读",
  "睡前音频",
  "当日打卡",
];

export default function MemberMenu() {
  return (
    <main className="relative min-h-screen overflow-hidden px-5 py-5 sm:px-8">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_-10%,#bdeeff_0,#ffffff00_36%),radial-gradient(circle_at_95%_10%,#ffd1ec_0,#ffffff00_30%),linear-gradient(145deg,#f6fbff_0%,#ffeaf6_46%,#eff2ff_100%)]" />
      <div className="liquid-orbit absolute right-[-10rem] top-20 -z-10 h-[26rem] w-[26rem] rounded-full bg-blue-300/30 blur-3xl" />
      <div className="liquid-orbit absolute bottom-[-12rem] left-[-10rem] -z-10 h-[28rem] w-[28rem] rounded-full bg-pink-300/35 blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <header className="flex items-center justify-between">
          <Link href="/" className="glass-button h-11 px-4">
            <ArrowLeft className="size-4" />
            返回首页
          </Link>
          <span className="flex size-11 items-center justify-center rounded-full border border-white/70 bg-white/45 shadow-[0_12px_40px_rgba(81,139,211,0.18)] backdrop-blur-xl">
            <MoonStar className="size-5 text-[#5978d7]" />
          </span>
        </header>

        <section className="grid gap-6 pb-16 pt-10 lg:grid-cols-[0.72fr_0.28fr] lg:pt-14">
          <div>
            <div className="glass-pill mb-6 inline-flex items-center gap-2">
              <Settings2 className="size-4 text-[#5978d7]" />
              <span>会员菜单</span>
            </div>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-950 sm:text-6xl">
              选择今天要进入的
              <span className="bg-gradient-to-r from-[#4c8fe8] via-[#9e7bf3] to-[#f47eb4] bg-clip-text text-transparent">
                能量入口
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
              这里先呈现会员空间的核心路径。当前为静态版本，后续可接入登录、
              内容发布、会员权限与打卡数据。
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="group glass-panel min-h-52 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(91,119,201,0.24)]"
                  >
                    <div
                      className={`mb-6 flex size-13 items-center justify-center rounded-3xl bg-gradient-to-br ${item.tone} text-white shadow-[0_14px_34px_rgba(116,132,216,0.28)]`}
                    >
                      <Icon className="size-6" />
                    </div>
                    <h2 className="text-xl font-semibold text-slate-950">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="space-y-4">
            <section className="glass-panel p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#89dfff] to-[#ffa4cf] text-white">
                  <HeartHandshake className="size-6" />
                </span>
                <div>
                  <h2 className="font-semibold text-slate-950">今日陪伴</h2>
                  <p className="text-sm text-slate-500">保持柔软，也保持边界。</p>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {rituals.map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-white/60 bg-white/35 px-4 py-3 text-sm text-slate-600"
                  >
                    <span>{item}</span>
                    <span className="text-xs font-semibold text-[#6a7edc]">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="glass-panel p-6">
              <div className="mb-4 flex items-center gap-3">
                <CalendarDays className="size-5 text-[#e375a9]" />
                <h2 className="font-semibold text-slate-950">本周节奏</h2>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {["一", "二", "三", "四", "五", "六", "日"].map((day, index) => (
                  <div
                    key={day}
                    className={`flex aspect-square items-center justify-center rounded-full text-sm font-medium ${
                      index < 4
                        ? "bg-gradient-to-br from-[#90dfff] to-[#f7a0cd] text-white"
                        : "bg-white/45 text-slate-500"
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </section>
      </div>
    </main>
  );
}
