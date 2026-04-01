import Logo from "@/components/logo";

const features = [
  {
    title: "Claude API & SDK",
    description: "Learn to integrate Claude into real applications using the official Anthropic SDK.",
  },
  {
    title: "Prompt Engineering",
    description: "Write effective prompts that produce consistent, high-quality results.",
  },
  {
    title: "Agentic Workflows",
    description: "Build multi-step agents that reason, plan, and use tools autonomously.",
  },
  {
    title: "Tool Use",
    description: "Give Claude the ability to call functions, query databases, and take actions.",
  },
  {
    title: "Streaming Responses",
    description: "Deliver fast, real-time AI output with server-sent events and streaming APIs.",
  },
  {
    title: "Production Patterns",
    description: "Deploy safely with evals, observability, rate limiting, and cost controls.",
  },
];

const modules = [
  {
    number: "01",
    title: "Getting Started",
    description: "Set up Claude Code, understand the API, and ship your first AI feature.",
    lessons: 4,
  },
  {
    number: "02",
    title: "Core Capabilities",
    description: "Master prompt design, tool use, and structured outputs.",
    lessons: 5,
  },
  {
    number: "03",
    title: "Building Agents",
    description: "Create autonomous agents that reason and act across multi-step tasks.",
    lessons: 4,
  },
  {
    number: "04",
    title: "Shipping to Production",
    description: "Add evals, logging, and safety guardrails before going live.",
    lessons: 3,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
          <Logo variant="light" />
          <div className="flex items-center gap-2 sm:gap-3">
            <button className="min-h-[44px] min-w-[44px] rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:text-white sm:px-4">
              Sign in
            </button>
            <button className="min-h-[44px] rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500">
              Start Free
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-28">
        <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Learn Claude Code by building a real product
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-slate-400 sm:mt-6 sm:text-lg">
          A free course where you build this exact platform from scratch. 16 lessons. No experience needed.
        </p>
        <button className="mt-8 w-full rounded-full bg-indigo-600 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-indigo-500 sm:mt-10 sm:w-auto sm:py-3">
          Start Building
        </button>
      </section>

      {/* Features */}
      <section className="border-t border-slate-800 bg-slate-800/40 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">What you'll learn</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-700 bg-slate-800 p-6"
              >
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">Course modules</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {modules.map((mod) => (
              <div
                key={mod.number}
                className="rounded-xl border border-slate-700 bg-slate-800/60 p-6"
              >
                <span className="text-sm font-mono font-semibold text-indigo-400">Module {mod.number}</span>
                <h3 className="mt-2 text-xl font-semibold text-white">{mod.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{mod.description}</p>
                <p className="mt-4 text-xs font-medium text-slate-500">{mod.lessons} lessons</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-slate-800 bg-slate-800/40 py-16 sm:py-24">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to start building?</h2>
          <p className="mt-4 text-sm text-slate-400 sm:text-base">
            Join developers learning to build production AI applications with Claude.
          </p>
          <button className="mt-8 w-full rounded-full bg-indigo-600 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-indigo-500 sm:w-auto sm:py-3">
            Start Building — It's Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-slate-500">
          <Logo size="small" variant="light" />
          <span className="mt-1 block">&copy; {new Date().getFullYear()} Claude Course. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
