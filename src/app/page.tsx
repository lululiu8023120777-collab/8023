import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  CalendarCheck,
  Headphones,
  Menu,
  MoonStar,
  Sparkles,
} from "lucide-react";

const featureCards = [
  {
    title: "每日能量卡",
    description: "一张轻盈提示，把今天的注意力带回自己。",
    icon: Sparkles,
  },
  {
    title: "文章疗愈室",
    description: "围绕关系、情绪、成长与内在秩序的深度内容。",
    icon: BookOpenText,
  },
  {
    title: "音频陪伴",
    description: "睡前、低落时、独处时，都有一段声音接住你。",
    icon: Headphones,
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_20%_10%,#ffd7ef_0,#ffffff00_30%),radial-gradient(circle_at_80%_15%,#b9e8ff_0,#ffffff00_36%),linear-gradient(135deg,#e7f7ff_0%,#ffe7f5_42%,#f7f2ff_100%)]" />
      <div className="liquid-orbit absolute left-[-12rem] top-16 -z-10 h-96 w-96 rounded-full bg-cyan-200/40 blur-3xl" />
      <div className="liquid-orbit absolute bottom-[-10rem] right-[-8rem] -z-10 h-[28rem] w-[28rem] rounded-full bg-pink-300/35 blur-3xl" />

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-full border border-white/70 bg-white/45 shadow-[0_12px_40px_rgba(81,139,211,0.18)] backdrop-blur-xl">
            <MoonStar className="size-5 text-[#5978d7]" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-slate-900">
              8023小星球
            </span>
            <span className="block text-xs text-slate-500">会员空间</span>
          </span>
        </Link>
        <Link
          href="/menu"
          aria-label="打开会员菜单"
          className="glass-button size-11"
        >
          <Menu className="size-5" />
        </Link>
      </header>

      <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-14 pt-4 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6 lg:pb-20 lg:pt-10">
        <div className="relative z-10 max-w-2xl">
          <div className="glass-pill mb-6 inline-flex items-center gap-2">
            <Sparkles className="size-4 text-[#df6da7]" />
            <span>今日已为你点亮新的能量</span>
          </div>

          <h1 className="max-w-xl text-5xl font-semibold leading-[1.05] text-slate-950 sm:text-6xl lg:text-7xl">
            回到你的
            <span className="block bg-gradient-to-r from-[#4c8fe8] via-[#9e7bf3] to-[#f47eb4] bg-clip-text text-transparent">
              小星球
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
            一个为女性成长、身心疗愈与灵性陪伴准备的会员空间。每天一点光，
            慢慢建立属于自己的内在秩序。
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/menu" className="primary-button">
              进入会员菜单
              <ArrowRight className="size-4" />
            </Link>
            <Link href="#today" className="secondary-button">
              查看今日能量
            </Link>
          </div>

          <div className="mt-8 grid max-w-lg grid-cols-3 gap-3">
            {[
              ["07", "连续打卡"],
              ["18", "疗愈音频"],
              ["42", "成长文章"],
            ].map(([value, label]) => (
              <div key={label} className="glass-panel p-4 text-center">
                <div className="text-2xl font-semibold text-slate-950">
                  {value}
                </div>
                <div className="mt-1 text-xs text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[380px] lg:min-h-[560px]">
          <div className="absolute inset-x-0 top-8 mx-auto aspect-square w-[88%] max-w-[620px] overflow-hidden rounded-[2rem] border border-white/60 bg-white/25 shadow-[0_35px_110px_rgba(92,112,204,0.25)] backdrop-blur-2xl sm:rounded-[2.5rem]">
            <Image
              src="/hero-planet.png"
              alt="蓝粉渐变的小星球疗愈空间"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 52vw, 90vw"
            />
          </div>
          <div className="glass-panel absolute bottom-0 left-3 right-3 p-5 shadow-[0_24px_70px_rgba(73,106,181,0.22)] sm:left-auto sm:right-8 sm:w-80">
            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8bd8ff] to-[#ff9acb] text-white">
                <CalendarCheck className="size-5" />
              </span>
              <div>
                <div className="font-semibold text-slate-950">今日练习</div>
                <div className="text-sm text-slate-500">把感受写下来，不急着解释。</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="today" className="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="glass-panel p-6 sm:p-8">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#d65f9d]">每日能量卡</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-950">
                  温柔地重新选择
                </h2>
              </div>
              <Sparkles className="size-7 text-[#7192eb]" />
            </div>
            <p className="text-base leading-8 text-slate-600">
              今天不需要证明自己足够好。你只需要在每一次紧绷出现时，
              轻轻提醒自己：我可以慢一点，我也值得被支持。
            </p>
            <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#526fd7]">
              标记已读
              <ArrowRight className="size-4" />
            </button>
          </article>

          <div className="grid gap-4 sm:grid-cols-3">
            {featureCards.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="glass-panel p-5">
                  <span className="mb-5 flex size-11 items-center justify-center rounded-2xl bg-white/65 text-[#687edb] shadow-sm">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="text-lg font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
