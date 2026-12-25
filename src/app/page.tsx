export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-xl w-full rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 shadow-xl space-y-4">
        <span className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          TensorPass AI Connect SDK Demo
        </span>
        <h1 className="text-3xl font-bold tracking-tight">
          Next.js + AI Connect Assistant
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed">
          This demo integrates <code className="text-zinc-200">@tensorpass/aiconnect</code> and{' '}
          <code className="text-zinc-200">@tensorpass/aiconnect-react</code> so visitors can connect
          their own AI Wallet account and chat directly on the page without server-side API keys.
        </p>
        <div className="pt-2 text-xs text-zinc-500">
          Click the AI chat button in the bottom-right corner to connect your AI Wallet and start chatting.
        </div>
      </div>
    </main>
  );
}
